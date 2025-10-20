// app/context/CartContext.jsx
"use client";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

const CartContext = createContext();

// Safe Storage Utility for Quota Handling
const SafeStorage = {
  isStorageAvailable() {
    try {
      const test = "__storage_test__";
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch (e) {
      return false;
    }
  },

  setItem(key, value) {
    if (!this.isStorageAvailable()) {
      return this.setFallback(key, value);
    }

    try {
      // Optimize data before storing
      const optimizedData = this.optimizeCartData(value);
      const dataStr = JSON.stringify(optimizedData);

      // Check size before storing
      if (new Blob([dataStr]).size > 500000) {
        // 500KB limit
        console.warn("Cart data too large, storing minimal version");
        const minimalData = this.getMinimalData(value);
        localStorage.setItem(key, JSON.stringify(minimalData));
        return true;
      }

      localStorage.setItem(key, dataStr);
      return true;
    } catch (error) {
      if (error.name === "QuotaExceededError") {
        console.warn("Storage quota exceeded, using fallback");
        return this.setFallback(key, value);
      }
      return false;
    }
  },

  getItem(key) {
    if (!this.isStorageAvailable()) {
      return this.getFallback(key);
    }
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      return this.getFallback(key);
    }
  },

  // Remove large files from cart data
  optimizeCartData(cartItems) {
    return cartItems.map((item) => ({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image,
      category: item.category,
      isCustomized: item.isCustomized,
      addedAt: item.addedAt,
      // Optimize customization data - remove large files
      customization: item.customization
        ? {
            teamName: item.customization.teamName,
            style: item.customization.style,
            color: item.customization.color,
            sleeveColor: item.customization.sleeveColor,
            collarColor: item.customization.collarColor,
            // Don't store file data in localStorage
            hasTeamLogo: !!item.customization.teamLogo,
            hasLogos: Object.values(item.customization.logos || {}).some(
              Boolean
            ),
            player: item.customization.player
              ? {
                  name: item.customization.player.name,
                  number: item.customization.player.number,
                  size: item.customization.player.size,
                  position: item.customization.player.position,
                }
              : null,
            designSpecs: item.customization.designSpecs,
            players: item.customization.players
              ? item.customization.players.map((p) => ({
                  name: p.name,
                  number: p.number,
                  size: p.size,
                  position: p.position,
                }))
              : [],
            createdAt: item.customization.createdAt,
          }
        : null,
      color: item.color,
      size: item.size,
    }));
  },

  // Even more minimal data for extreme cases
  getMinimalData(cartItems) {
    return cartItems.map((item) => ({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      isCustomized: item.isCustomized,
      // Only essential customization data
      customization: item.customization
        ? {
            teamName: item.customization.teamName,
            style: item.customization.style,
            player: item.customization.player
              ? {
                  name: item.customization.player.name,
                  number: item.customization.player.number,
                }
              : null,
          }
        : null,
    }));
  },

  // In-memory fallback storage
  fallbackStorage: new Map(),
  setFallback(key, value) {
    this.fallbackStorage.set(key, value);
    console.warn("Using in-memory fallback storage");
    return true;
  },

  getFallback(key) {
    return this.fallbackStorage.get(key) || null;
  },

  removeItem(key) {
    if (!this.isStorageAvailable()) {
      this.fallbackStorage.delete(key);
      return;
    }
    try {
      localStorage.removeItem(key);
    } catch (error) {
      this.fallbackStorage.delete(key);
    }
  },
};

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);

  // ✅ Load saved cart from storage safely
  useEffect(() => {
    try {
      const savedCart = SafeStorage.getItem("cartItems");
      if (savedCart) {
        setCartItems(savedCart);
      }
    } catch (error) {
      console.error("Error loading cart:", error);
      setCartItems([]);
    }
  }, []);

  // ✅ Save cart to storage safely with optimization
  useEffect(() => {
    if (cartItems.length > 0) {
      try {
        SafeStorage.setItem("cartItems", cartItems);
      } catch (error) {
        console.error("Error saving cart:", error);
      }
    } else {
      SafeStorage.removeItem("cartItems");
    }
  }, [cartItems]);

  // ✅ Auto-calculate total and count
  useEffect(() => {
    const total = cartItems.reduce(
      (sum, item) => sum + (item.price || 0) * (item.quantity || 1),
      0
    );
    const count = cartItems.reduce(
      (sum, item) => sum + (item.quantity || 1),
      0
    );
    setCartTotal(total);
    setCartCount(count);
  }, [cartItems]);

  // ✅ Add regular product to cart
  const addToCart = useCallback(
    (product, quantity = 1, color = "", size = "") => {
      if (!product?.id) {
        console.error("Invalid product data");
        return;
      }

      setCartItems((prevItems) => {
        const existingIndex = prevItems.findIndex(
          (item) =>
            item.id === product.id &&
            item.color === color &&
            item.size === size &&
            !item.isCustomized // Don't mix with customized items
        );

        if (existingIndex !== -1) {
          const updated = [...prevItems];
          const newQuantity = Math.min(
            (updated[existingIndex].quantity || 0) + quantity,
            99
          );
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: newQuantity,
          };
          return updated;
        } else {
          // Limit total cart items
          if (prevItems.length >= 50) {
            console.warn("Cart limit reached (50 items), removing oldest");
            const filteredItems = prevItems.slice(1);
            return [
              ...filteredItems,
              {
                ...product,
                quantity: Math.min(quantity, 99),
                color,
                size,
                addedAt: new Date().toISOString(),
              },
            ];
          }

          return [
            ...prevItems,
            {
              ...product,
              quantity: Math.min(quantity, 99),
              color,
              size,
              addedAt: new Date().toISOString(),
            },
          ];
        }
      });
    },
    []
  );

  // ✅ Add customized uniform to cart (optimized)
  const addCustomizedUniformToCart = useCallback(
    (baseProduct, players = [], customization = {}) => {
      if (!players.length || !customization.teamName) {
        console.error("Invalid customization data");
        return;
      }

      setCartItems((prevItems) => {
        const newItems = players.map((player, index) => {
          const uniqueId = `custom-${customization.teamName}-${
            player.id || index
          }-${Date.now()}`;

          return {
            id: uniqueId,
            name: `${customization.teamName} - ${player.name} #${player.number}`,
            price: baseProduct?.price || 2499,
            image: baseProduct?.image || "/uniform-thumbnail.jpg",
            description: `Custom ${customization.style} uniform`,
            category: "custom-uniforms",
            quantity: 1,
            customization: {
              teamName: customization.teamName,
              style: customization.style,
              color: customization.color,
              sleeveColor: customization.sleeveColor,
              collarColor: customization.collarColor,
              // Don't store file data in cart
              hasTeamLogo: !!customization.teamLogo,
              hasLogos: Object.values(customization.logos || {}).some(Boolean),
              player: {
                name: player.name,
                number: player.number,
                size: player.size || "M",
                position: player.position || "Player",
              },
              designSpecs: {
                playerName: customization.defaultPlayerName,
                playerNumber: customization.defaultPlayerNumber,
              },
              players: customization.players || [],
              createdAt: new Date().toISOString(),
            },
            addedAt: new Date().toISOString(),
            isCustomized: true,
          };
        });

        // Limit total cart items
        const totalAfterAdd = prevItems.length + newItems.length;
        if (totalAfterAdd > 50) {
          const itemsToKeep = 50 - newItems.length;
          const filteredPrev = prevItems.slice(-Math.max(0, itemsToKeep));
          return [...filteredPrev, ...newItems];
        }

        return [...prevItems, ...newItems];
      });
    },
    []
  );

  // ✅ Add single customized uniform
  const addSingleCustomizedUniform = useCallback(
    (baseProduct, customization = {}) => {
      if (!customization.teamName) {
        console.error("Team name required for customized uniform");
        return;
      }

      setCartItems((prevItems) => {
        const uniqueId = `custom-${customization.teamName}-${Date.now()}`;

        const customItem = {
          id: uniqueId,
          name: `${customization.teamName} Uniform`,
          price: baseProduct?.price || 2499,
          image: baseProduct?.image || "/uniform-thumbnail.jpg",
          description: `Custom ${customization.style} uniform`,
          category: "custom-uniforms",
          quantity: 1,
          customization: {
            teamName: customization.teamName,
            style: customization.style,
            color: customization.color,
            sleeveColor: customization.sleeveColor,
            collarColor: customization.collarColor,
            hasTeamLogo: !!customization.teamLogo,
            hasLogos: Object.values(customization.logos || {}).some(Boolean),
            designSpecs: {
              playerName: customization.defaultPlayerName,
              playerNumber: customization.defaultPlayerNumber,
            },
            players: customization.players || [],
            createdAt: new Date().toISOString(),
          },
          addedAt: new Date().toISOString(),
          isCustomized: true,
        };

        // Limit total cart items
        if (prevItems.length >= 50) {
          const filteredItems = prevItems.slice(1);
          return [...filteredItems, customItem];
        }

        return [...prevItems, customItem];
      });
    },
    []
  );

  // ✅ Remove item
  const removeFromCart = useCallback((itemId, color = "", size = "") => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => {
        if (item.isCustomized) {
          return item.id !== itemId;
        }
        return !(
          item.id === itemId &&
          item.color === color &&
          item.size === size
        );
      })
    );
  }, []);

  // ✅ Update quantity
  const updateQuantity = useCallback(
    (itemId, newQuantity, color = "", size = "") => {
      if (newQuantity < 1) {
        removeFromCart(itemId, color, size);
        return;
      }

      const finalQuantity = Math.min(newQuantity, 99);

      setCartItems((prevItems) =>
        prevItems.map((item) => {
          if (item.isCustomized) {
            return item.id === itemId
              ? { ...item, quantity: finalQuantity }
              : item;
          }
          return item.id === itemId &&
            item.color === color &&
            item.size === size
            ? { ...item, quantity: finalQuantity }
            : item;
        })
      );
    },
    [removeFromCart]
  );

  // ✅ Utility functions
  const clearCart = useCallback(() => {
    setCartItems([]);
    SafeStorage.removeItem("cartItems");
  }, []);

  const getItemQuantity = useCallback(
    (productId, color = "", size = "") => {
      const item = cartItems.find((item) => {
        if (item.isCustomized) {
          return item.id === productId;
        }
        return (
          item.id === productId && item.color === color && item.size === size
        );
      });
      return item ? item.quantity : 0;
    },
    [cartItems]
  );

  // ✅ Get customized items only
  const getCustomizedItems = useCallback(() => {
    return cartItems.filter((item) => item.isCustomized);
  }, [cartItems]);

  // ✅ Get regular items only
  const getRegularItems = useCallback(() => {
    return cartItems.filter((item) => !item.isCustomized);
  }, [cartItems]);

  // ✅ Get team items by team name
  const getTeamItems = useCallback(
    (teamName) => {
      return cartItems.filter(
        (item) => item.isCustomized && item.customization?.teamName === teamName
      );
    },
    [cartItems]
  );

  const value = {
    cartItems,
    cartCount,
    cartTotal,
    addToCart,
    addCustomizedUniformToCart,
    addSingleCustomizedUniform,
    removeFromCart,
    updateQuantity,
    clearCart,
    getItemQuantity,
    getCustomizedItems,
    getRegularItems,
    getTeamItems,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
