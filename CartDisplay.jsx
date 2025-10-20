// app/cart/page.js
"use client";
import { useCart } from "@/app/context/CartContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Trash2,
  Plus,
  Minus,
  ShoppingCart,
  Shirt,
  Users,
  CreditCard,
  Home,
  Package,
  AlertCircle,
  Palette,
  Type,
  Image as ImageIcon,
  Video,
  File,
  Zap,
  Download,
  MessageCircle,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  }).format(price / 100);

// File icon component
const FileIcon = ({ type, className = "w-4 h-4" }) => {
  switch (type) {
    case "image":
      return <ImageIcon className={className} />;
    case "video":
      return <Video className={className} />;
    case "pdf":
      return <File className={className} />;
    case "vector":
      return <File className={className} />;
    case "design":
      return <File className={className} />;
    default:
      return <File className={className} />;
  }
};

export default function CartPage() {
  const {
    cartItems,
    cartCount,
    cartTotal,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCustomizedItems,
    getRegularItems,
  } = useCart();

  const [mounted, setMounted] = useState(false);
  const [customizedItems, setCustomizedItems] = useState([]);
  const [regularItems, setRegularItems] = useState([]);
  const [expandedItems, setExpandedItems] = useState({});

  useEffect(() => {
    setMounted(true);
    const customized = getCustomizedItems();
    const regular = getRegularItems();
    setCustomizedItems(customized);
    setRegularItems(regular);
  }, [cartItems, getCustomizedItems, getRegularItems]);

  const toggleExpand = (itemId) => {
    setExpandedItems((prev) => ({
      ...prev,
      [itemId]: !prev[itemId],
    }));
  };

  // Generate unique key for each cart item
  const generateItemKey = (item, index) => {
    if (item.isCustomized && item.customization?.player) {
      return `${item.id}-${item.customization.player.name}-${item.customization.player.number}-${index}`;
    }
    if (!item.isCustomized) {
      return `${item.id}-${item.color || "default"}-${
        item.size || "default"
      }-${index}`;
    }
    return `${item.id}-${index}`;
  };

  // Count total uploaded files
  const countUploadedFiles = (customization) => {
    let count = 0;

    // Count logos
    if (customization.logos) {
      count += Object.values(customization.logos).filter(
        (logo) => logo !== null
      ).length;
    }

    // Count team logo
    if (customization.teamLogo) count++;

    // Count reference images
    if (customization.referenceImages) {
      count += Object.values(customization.referenceImages).filter(
        (img) => img !== null
      ).length;
    }

    // Count reference videos
    if (customization.referenceVideos) {
      count += Object.values(customization.referenceVideos).filter(
        (video) => video !== null
      ).length;
    }

    // Count custom designs
    if (customization.customDesigns) {
      count += customization.customDesigns.length;
    }

    return count;
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-700">
            Loading Cart...
          </h2>
        </div>
      </div>
    );
  }

  if (cartCount === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-12">
            <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingCart className="w-12 h-12 text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Your cart is empty
            </h2>
            <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto">
              Start customizing your team uniforms or browse our collection of
              sports apparel.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/componets/Sportsware">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg">
                  <Package className="w-5 h-5 mr-2" />
                  Browse Products
                </Button>
              </Link>
              <Link href="/">
                <Button
                  variant="outline"
                  className="px-8 py-3 text-lg border-2"
                >
                  <Home className="w-5 h-5 mr-2" />
                  Back to Home
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
              <ShoppingCart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Shopping Cart
              </h1>
              <p className="text-gray-600 mt-1">
                Review and manage your customized uniforms
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 mt-4 lg:mt-0">
            <div className="text-right">
              <p className="text-sm text-gray-600">Total Items</p>
              <p className="text-2xl font-bold text-blue-600">{cartCount}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Total Amount</p>
              <p className="text-2xl font-bold text-green-600">
                {formatPrice(cartTotal)}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Customized Uniforms Section */}
            {customizedItems.length > 0 && (
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Shirt className="w-6 h-6 text-white" />
                      <h2 className="text-xl font-semibold text-white">
                        Customized Uniforms
                      </h2>
                      <span className="bg-white text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                        {customizedItems.length} item
                        {customizedItems.length !== 1 ? "s" : ""}
                      </span>
                    </div>
                    <div className="text-white text-sm">
                      {customizedItems.reduce(
                        (sum, item) => sum + item.quantity,
                        0
                      )}{" "}
                      total uniforms
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="space-y-6">
                    {customizedItems.map((item, index) => {
                      const uploadedFilesCount = countUploadedFiles(
                        item.customization || {}
                      );
                      const isExpanded = expandedItems[item.id];

                      return (
                        <div
                          key={generateItemKey(item, index)}
                          className="border-2 border-blue-100 rounded-xl p-6 hover:border-blue-200 transition-colors"
                        >
                          <div className="flex flex-col lg:flex-row gap-6">
                            {/* Product Image */}
                            <div className="flex-shrink-0">
                              <div className="w-32 h-32 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl flex items-center justify-center border-2 border-blue-200 shadow-sm">
                                {item.image &&
                                item.image !== "/uniform-thumbnail.jpg" ? (
                                  <Image
                                    src={item.image}
                                    alt={item.name}
                                    width={128}
                                    height={128}
                                    className="object-cover rounded-lg"
                                  />
                                ) : (
                                  <div
                                    className="w-24 h-24 rounded-xl flex flex-col items-center justify-center border-2 shadow-inner"
                                    style={{
                                      backgroundColor:
                                        item.customization?.color || "#1e40af",
                                      borderColor:
                                        item.customization?.sleeveColor ||
                                        "#1e40af",
                                    }}
                                  >
                                    <span className="text-white text-2xl font-bold drop-shadow-lg">
                                      #
                                      {item.customization?.player?.number ||
                                        "10"}
                                    </span>
                                    <span className="text-white text-xs mt-1 font-medium drop-shadow-lg">
                                      {item.customization?.player?.name ||
                                        "PLAYER"}
                                    </span>
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Product Details */}
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4">
                                <div className="flex-1">
                                  <div className="flex items-start justify-between mb-3">
                                    <h3 className="font-bold text-xl text-gray-900">
                                      {item.name}
                                    </h3>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => toggleExpand(item.id)}
                                      className="text-blue-600 hover:text-blue-700"
                                    >
                                      {isExpanded
                                        ? "Show Less"
                                        : "Show All Details"}
                                    </Button>
                                  </div>

                                  {/* Basic Customization Details */}
                                  <div className="space-y-3">
                                    {/* Team and Style */}
                                    <div className="flex flex-wrap gap-3">
                                      {item.customization?.teamName && (
                                        <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-medium">
                                          🏆 {item.customization.teamName}
                                        </div>
                                      )}
                                      {item.customization?.style && (
                                        <div className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full font-medium">
                                          👕{" "}
                                          {item.customization.style.replace(
                                            /-/g,
                                            " "
                                          )}
                                        </div>
                                      )}
                                    </div>

                                    {/* Player Details - Always Visible */}
                                    {item.customization?.player && (
                                      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-200">
                                        <div className="flex items-center gap-2 mb-3">
                                          <Users className="w-5 h-5 text-blue-600" />
                                          <div className="font-semibold text-blue-800 text-lg">
                                            Player Details
                                          </div>
                                        </div>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                          <div className="text-center">
                                            <div className="text-sm text-gray-600">
                                              Name
                                            </div>
                                            <div className="font-semibold text-gray-900">
                                              {item.customization.player.name}
                                            </div>
                                          </div>
                                          <div className="text-center">
                                            <div className="text-sm text-gray-600">
                                              Number
                                            </div>
                                            <div className="font-bold text-blue-600 text-lg">
                                              #
                                              {item.customization.player.number}
                                            </div>
                                          </div>
                                          <div className="text-center">
                                            <div className="text-sm text-gray-600">
                                              Size
                                            </div>
                                            <div className="font-semibold text-gray-900">
                                              {item.customization.player.size}
                                            </div>
                                          </div>
                                          <div className="text-center">
                                            <div className="text-sm text-gray-600">
                                              Position
                                            </div>
                                            <div className="font-semibold text-gray-900">
                                              {
                                                item.customization.player
                                                  .position
                                              }
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    )}

                                    {/* Expanded Details */}
                                    {isExpanded && item.customization && (
                                      <div className="space-y-4 mt-4 p-4 bg-gray-50 rounded-lg border">
                                        {/* Colors Section */}
                                        <div>
                                          <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                                            <Palette className="w-4 h-4 text-blue-600" />
                                            Colors & Design
                                          </h4>
                                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                              <div className="flex items-center gap-3">
                                                <div
                                                  className="w-6 h-6 rounded border-2 border-white shadow-lg"
                                                  style={{
                                                    backgroundColor:
                                                      item.customization.color,
                                                  }}
                                                ></div>
                                                <span className="font-medium">
                                                  Main Color:{" "}
                                                </span>
                                                <span className="text-gray-600">
                                                  {item.customization.color}
                                                </span>
                                              </div>
                                              <div className="flex items-center gap-3">
                                                <div
                                                  className="w-6 h-6 rounded border-2 border-white shadow-lg"
                                                  style={{
                                                    backgroundColor:
                                                      item.customization
                                                        .sleeveColor,
                                                  }}
                                                ></div>
                                                <span className="font-medium">
                                                  Sleeve Color:{" "}
                                                </span>
                                                <span className="text-gray-600">
                                                  {
                                                    item.customization
                                                      .sleeveColor
                                                  }
                                                </span>
                                              </div>
                                              {item.customization
                                                .collarColor && (
                                                <div className="flex items-center gap-3">
                                                  <div
                                                    className="w-6 h-6 rounded border-2 border-white shadow-lg"
                                                    style={{
                                                      backgroundColor:
                                                        item.customization
                                                          .collarColor,
                                                    }}
                                                  ></div>
                                                  <span className="font-medium">
                                                    Collar Color:{" "}
                                                  </span>
                                                  <span className="text-gray-600">
                                                    {
                                                      item.customization
                                                        .collarColor
                                                    }
                                                  </span>
                                                </div>
                                              )}
                                            </div>

                                            {/* Font Settings */}
                                            <div className="space-y-2">
                                              <div className="flex items-center gap-2">
                                                <Type className="w-4 h-4 text-blue-600" />
                                                <span className="font-medium">
                                                  Font Family:{" "}
                                                </span>
                                                <span className="text-gray-600">
                                                  {item.customization
                                                    .fontFamily || "Arial"}
                                                </span>
                                              </div>
                                              {item.customization
                                                .reflectiveStrips && (
                                                <div className="flex items-center gap-2">
                                                  <Zap className="w-4 h-4 text-yellow-600" />
                                                  <span className="font-medium">
                                                    Reflective Strips:{" "}
                                                  </span>
                                                  <span className="text-green-600">
                                                    Yes
                                                  </span>
                                                </div>
                                              )}
                                            </div>
                                          </div>
                                        </div>

                                        {/* Logos Section */}
                                        {(item.customization.logos ||
                                          item.customization.teamLogo) && (
                                          <div>
                                            <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                                              <ImageIcon className="w-4 h-4 text-blue-600" />
                                              Logos & Graphics
                                            </h4>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                              {Object.entries(
                                                item.customization.logos || {}
                                              ).map(
                                                ([position, logo]) =>
                                                  logo && (
                                                    <div
                                                      key={position}
                                                      className="flex items-center gap-2"
                                                    >
                                                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                                                      <span className="font-medium capitalize">
                                                        {position.replace(
                                                          /([A-Z])/g,
                                                          " $1"
                                                        )}
                                                        :{" "}
                                                      </span>
                                                      <span className="text-green-600">
                                                        Uploaded
                                                      </span>
                                                    </div>
                                                  )
                                              )}
                                              {item.customization.teamLogo && (
                                                <div className="flex items-center gap-2">
                                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                                  <span className="font-medium">
                                                    Team Logo:{" "}
                                                  </span>
                                                  <span className="text-green-600">
                                                    Uploaded
                                                  </span>
                                                </div>
                                              )}
                                            </div>
                                          </div>
                                        )}

                                        {/* Uploaded Files Section */}
                                        {uploadedFilesCount > 0 && (
                                          <div>
                                            <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                                              <Download className="w-4 h-4 text-blue-600" />
                                              Uploaded Files (
                                              {uploadedFilesCount})
                                            </h4>
                                            <div className="space-y-2">
                                              {/* Reference Images */}
                                              {item.customization
                                                .referenceImages &&
                                                Object.entries(
                                                  item.customization
                                                    .referenceImages
                                                ).map(
                                                  ([view, image]) =>
                                                    image && (
                                                      <div
                                                        key={view}
                                                        className="flex items-center gap-2 text-sm"
                                                      >
                                                        <FileIcon
                                                          type="image"
                                                          className="w-4 h-4 text-blue-600"
                                                        />
                                                        <span className="font-medium capitalize">
                                                          {view} Reference:{" "}
                                                        </span>
                                                        <span className="text-gray-600">
                                                          {image.name ||
                                                            "Image"}
                                                        </span>
                                                      </div>
                                                    )
                                                )}

                                              {/* Reference Videos */}
                                              {item.customization
                                                .referenceVideos &&
                                                Object.entries(
                                                  item.customization
                                                    .referenceVideos
                                                ).map(
                                                  ([type, video]) =>
                                                    video && (
                                                      <div
                                                        key={type}
                                                        className="flex items-center gap-2 text-sm"
                                                      >
                                                        <FileIcon
                                                          type="video"
                                                          className="w-4 h-4 text-red-600"
                                                        />
                                                        <span className="font-medium capitalize">
                                                          {type} Video:{" "}
                                                        </span>
                                                        <span className="text-gray-600">
                                                          {video.name ||
                                                            "Video"}
                                                        </span>
                                                      </div>
                                                    )
                                                )}

                                              {/* Custom Designs */}
                                              {item.customization
                                                .customDesigns &&
                                                item.customization.customDesigns.map(
                                                  (design, idx) => (
                                                    <div
                                                      key={idx}
                                                      className="flex items-center gap-2 text-sm"
                                                    >
                                                      <FileIcon
                                                        type="design"
                                                        className="w-4 h-4 text-purple-600"
                                                      />
                                                      <span className="font-medium">
                                                        Custom Design:{" "}
                                                      </span>
                                                      <span className="text-gray-600">
                                                        {design.name ||
                                                          `Design ${idx + 1}`}
                                                      </span>
                                                    </div>
                                                  )
                                                )}
                                            </div>
                                          </div>
                                        )}

                                        {/* Default Settings */}
                                        <div>
                                          <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                                            <span>⚙️</span>
                                            Default Settings
                                          </h4>
                                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                            {item.customization
                                              .defaultPlayerName && (
                                              <div className="flex items-center gap-2">
                                                <span className="font-medium">
                                                  Default Name:{" "}
                                                </span>
                                                <span className="text-gray-600">
                                                  {
                                                    item.customization
                                                      .defaultPlayerName
                                                  }
                                                </span>
                                              </div>
                                            )}
                                            {item.customization
                                              .defaultPlayerNumber && (
                                              <div className="flex items-center gap-2">
                                                <span className="font-medium">
                                                  Default Number:{" "}
                                                </span>
                                                <span className="text-gray-600">
                                                  {
                                                    item.customization
                                                      .defaultPlayerNumber
                                                  }
                                                </span>
                                              </div>
                                            )}
                                          </div>
                                        </div>
                                      </div>
                                    )}

                                    {/* Quick Features Summary */}
                                    <div className="flex flex-wrap gap-2">
                                      {item.customization?.reflectiveStrips && (
                                        <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-medium">
                                          ✨ Reflective Strips
                                        </span>
                                      )}
                                      {item.customization?.fontFamily &&
                                        item.customization.fontFamily !==
                                          "Arial" && (
                                          <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-medium">
                                            🔤 Custom Font:{" "}
                                            {item.customization.fontFamily}
                                          </span>
                                        )}
                                      {uploadedFilesCount > 0 && (
                                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
                                          📎 {uploadedFilesCount} Files Uploaded
                                        </span>
                                      )}
                                      {item.customization?.logos &&
                                        Object.values(
                                          item.customization.logos
                                        ).filter(Boolean).length > 0 && (
                                          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
                                            🏷️{" "}
                                            {
                                              Object.values(
                                                item.customization.logos
                                              ).filter(Boolean).length
                                            }{" "}
                                            Logos
                                          </span>
                                        )}
                                    </div>
                                  </div>
                                </div>

                                {/* Price and Quantity */}
                                <div className="flex flex-col items-end gap-4">
                                  <div className="text-right">
                                    <div className="text-3xl font-bold text-green-600">
                                      {formatPrice(item.price)}
                                    </div>
                                    <div className="text-sm text-gray-500 mt-1">
                                      per uniform
                                    </div>
                                  </div>

                                  {/* Quantity Controls */}
                                  <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-3 bg-gray-100 rounded-2xl p-2">
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() =>
                                          updateQuantity(
                                            item.id,
                                            item.quantity - 1
                                          )
                                        }
                                        disabled={item.quantity <= 1}
                                        className="h-10 w-10 p-0 rounded-full hover:bg-gray-200 transition-colors"
                                      >
                                        <Minus className="w-4 h-4" />
                                      </Button>

                                      <span className="w-12 text-center font-bold text-lg">
                                        {item.quantity}
                                      </span>

                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() =>
                                          updateQuantity(
                                            item.id,
                                            item.quantity + 1
                                          )
                                        }
                                        className="h-10 w-10 p-0 rounded-full hover:bg-gray-200 transition-colors"
                                      >
                                        <Plus className="w-4 h-4" />
                                      </Button>
                                    </div>

                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => removeFromCart(item.id)}
                                      className="h-10 w-10 p-0 rounded-full text-red-600 hover:text-red-700 hover:bg-red-50 transition-colors"
                                      title="Remove item"
                                    >
                                      <Trash2 className="w-5 h-5" />
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Regular Items Section */}
            {regularItems.length > 0 && (
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-gray-600 to-gray-700 px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Package className="w-6 h-6 text-white" />
                    <h2 className="text-xl font-semibold text-white">
                      Regular Products
                    </h2>
                    <span className="bg-white text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                      {regularItems.length} item
                      {regularItems.length !== 1 ? "s" : ""}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="space-y-4">
                    {regularItems.map((item, index) => (
                      <div
                        key={generateItemKey(item, index)}
                        className="border border-gray-200 rounded-xl p-6 hover:border-gray-300 transition-colors"
                      >
                        <div className="flex flex-col lg:flex-row gap-6">
                          {/* Product Image */}
                          <div className="flex-shrink-0">
                            <div className="w-24 h-24 bg-gray-100 rounded-xl flex items-center justify-center border-2 border-gray-300">
                              {item.image ? (
                                <Image
                                  src={item.image}
                                  alt={item.name}
                                  width={96}
                                  height={96}
                                  className="object-cover rounded-lg"
                                />
                              ) : (
                                <Package className="w-8 h-8 text-gray-400" />
                              )}
                            </div>
                          </div>

                          {/* Product Details */}
                          <div className="flex-1">
                            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4">
                              <div className="flex-1">
                                <h3 className="font-semibold text-lg text-gray-900 mb-2">
                                  {item.name}
                                </h3>
                                <p className="text-gray-600 text-sm mb-3">
                                  {item.description}
                                </p>

                                {/* Color and Size */}
                                <div className="flex gap-6 text-sm text-gray-600 mb-3">
                                  {item.color && (
                                    <div className="flex items-center gap-2">
                                      <span className="font-medium">
                                        Color:
                                      </span>
                                      <div
                                        className="w-5 h-5 rounded-full border-2 border-white shadow"
                                        style={{ backgroundColor: item.color }}
                                      ></div>
                                    </div>
                                  )}
                                  {item.size && (
                                    <div className="flex items-center gap-2">
                                      <span className="font-medium">Size:</span>
                                      <span className="bg-gray-100 px-3 py-1 rounded-full font-medium">
                                        {item.size}
                                      </span>
                                    </div>
                                  )}
                                </div>

                                <div className="text-xl font-bold text-green-600">
                                  {formatPrice(item.price)}
                                </div>
                              </div>

                              {/* Quantity Controls */}
                              <div className="flex flex-col items-end gap-4">
                                <div className="flex items-center gap-3">
                                  <div className="flex items-center gap-2 bg-gray-100 rounded-xl p-2">
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() =>
                                        updateQuantity(
                                          item.id,
                                          item.quantity - 1,
                                          item.color,
                                          item.size
                                        )
                                      }
                                      disabled={item.quantity <= 1}
                                      className="h-8 w-8 p-0 rounded-full hover:bg-gray-200"
                                    >
                                      <Minus className="w-3 h-3" />
                                    </Button>

                                    <span className="w-8 text-center font-semibold">
                                      {item.quantity}
                                    </span>

                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() =>
                                        updateQuantity(
                                          item.id,
                                          item.quantity + 1,
                                          item.color,
                                          item.size
                                        )
                                      }
                                      className="h-8 w-8 p-0 rounded-full hover:bg-gray-200"
                                    >
                                      <Plus className="w-3 h-3" />
                                    </Button>
                                  </div>

                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() =>
                                      removeFromCart(
                                        item.id,
                                        item.color,
                                        item.size
                                      )
                                    }
                                    className="h-8 w-8 p-0 rounded-full text-red-600 hover:text-red-700 hover:bg-red-50"
                                    title="Remove item"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg sticky top-6">
              {/* Summary Header */}
              <div className="bg-gradient-to-r from-green-600 to-green-700 px-6 py-4 rounded-t-2xl">
                <h3 className="text-xl font-semibold text-white text-center">
                  Order Summary
                </h3>
              </div>

              <div className="p-6">
                {/* Cart Items Breakdown */}
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Custom Uniforms:</span>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">
                        {customizedItems.length}
                      </span>
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Regular Products:</span>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">
                        {regularItems.length}
                      </span>
                      <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                    </div>
                  </div>

                  <div className="border-t pt-3">
                    <div className="flex justify-between items-center text-base font-semibold">
                      <span>Total Items:</span>
                      <span className="text-blue-600">{cartCount}</span>
                    </div>
                  </div>
                </div>

                {/* Pricing Breakdown */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="font-medium">
                      {formatPrice(cartTotal)}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Shipping:</span>
                    <span className="font-medium">
                      {cartTotal > 50000 ? "FREE" : "₹99.00"}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tax (18%):</span>
                    <span className="font-medium">
                      {formatPrice(cartTotal * 0.18)}
                    </span>
                  </div>

                  <div className="border-t pt-3">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total Amount:</span>
                      <span className="text-green-600">
                        {formatPrice(
                          cartTotal +
                            (cartTotal > 50000 ? 0 : 9900) +
                            cartTotal * 0.18
                        )}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <Button
                    onClick={clearCart}
                    variant="outline"
                    className="w-full border-red-300 text-red-600 hover:bg-red-50 hover:text-red-700 py-3"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Clear Entire Cart
                  </Button>

                  <Link href="/componets/Sportsware" className="block">
                    <Button
                      variant="outline"
                      className="w-full border-blue-300 text-blue-600 hover:bg-blue-50 py-3"
                    >
                      <Package className="w-4 h-4 mr-2" />
                      Continue Shopping
                    </Button>
                  </Link>

                  <Link href="/checkout" className="block">
                    <Button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 text-lg font-semibold">
                      <CreditCard className="w-5 h-5 mr-2" />
                      Proceed to Checkout
                    </Button>
                  </Link>
                </div>

                {/* Security Badge */}
                <div className="mt-6 p-3 bg-green-50 border border-green-200 rounded-lg text-center">
                  <div className="flex items-center justify-center gap-2 text-green-700 text-sm">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    Secure Checkout • SSL Encrypted
                  </div>
                </div>
              </div>
            </div>

            {/* Team Summary */}
            {customizedItems.length > 0 && (
              <div className="mt-6 bg-blue-50 border border-blue-200 rounded-2xl p-4">
                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-blue-900 text-sm mb-2">
                      Team Summary
                    </h4>
                    <div className="space-y-1 text-xs text-blue-700">
                      <div>• {customizedItems.length} Custom Uniforms</div>
                      <div>
                        •{" "}
                        {
                          new Set(
                            customizedItems.map(
                              (item) => item.customization?.teamName
                            )
                          ).size
                        }{" "}
                        Unique Teams
                      </div>
                      <div>
                        •{" "}
                        {customizedItems.reduce(
                          (sum, item) => sum + item.quantity,
                          0
                        )}{" "}
                        Total Players
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Need Help Section */}
            <div className="mt-6 bg-orange-50 border border-orange-200 rounded-2xl p-4">
              <div className="flex items-start gap-3">
                <MessageCircle className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-orange-900 text-sm mb-1">
                    Need Help?
                  </h4>
                  <p className="text-orange-700 text-xs">
                    Contact our support team for assistance with your customized
                    uniforms.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
