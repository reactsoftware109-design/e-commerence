"use client";
import Logo from "@/app/assets/images/2-logo.jpg";
import Image from "next/image";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShoppingCart,
  Heart,
  User,
  Menu,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { useCart } from "@/app/context/CartContext";
import "@/app/styles/marquee.css";
import categories from "@/app/assets/data/categoriesData.js";
import { products } from "@/app/assets/data/productsData.js";
import Cart from "@/app/componets/HeaderCart.jsx";

export default function Header() {
  const [search, setSearch] = useState("");
  const [wishlistCount] = useState(1);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [buttonColor, setButtonColor] = useState("bg-green-500");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const router = useRouter();
  const { cartCount } = useCart();

  // Scroll detection for header visibility
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const viewportHeight = window.innerHeight;

      if (currentScrollY > viewportHeight && currentScrollY > lastScrollY) {
        setIsHeaderVisible(false);
      } else {
        setIsHeaderVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Animated button color change
  useEffect(() => {
    const colorInterval = setInterval(() => {
      setButtonColor((prev) =>
        prev === "bg-green-500" ? "bg-red-500" : "bg-green-500"
      );
    }, 2000);

    return () => clearInterval(colorInterval);
  }, []);

  const handleSearch = () => {
    if (search.trim()) {
      router.push("/componets/Sportsware");
      setIsSearchOpen(false);
    }
  };

  const handleCustomizeClick = () => {
    router.push("/Topuniform");
  };

  const recommended = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <header
      className={`w-full border-b bg-white shadow-sm sticky top-0 z-50 transition-transform duration-300 ${
        isHeaderVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      {/* 🔹 Top Bar - Compact */}
      <div className="hidden md:flex bg-gray-50 text-gray-600 h-6 items-center overflow-hidden relative text-xs">
        <div className="marquee">
          <div className="marquee-content">
            {[
              "Free Shipping Worldwide",
              "Custom Team Orders Available",
              "100% Quality Sportswear",
              "24/7 Customer Support",
            ].map((t, i) => (
              <span
                key={i}
                className="mx-4 text-xs hover:text-black cursor-pointer"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 🔹 Main Header Row - Compact */}
      <div className="px-3 sm:px-4 py-2 flex items-center justify-between gap-2">
        {/* Logo - Left */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <Menu size={20} className="text-gray-700" />
          </button>

          <Link href="/" className="flex items-center">
            <Image
              src={Logo}
              alt="Marsha Sportswear Logo"
              width={80}
              height={80}
              className="object-contain w-16 h-16 sm:w-20 sm:h-20"
              priority
            />
          </Link>
        </div>

        {/* 🔎 Search Box - Center (Desktop) */}
        <div className="hidden md:flex flex-1 max-w-md justify-center relative mx-4">
          <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden w-full">
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search sportswear..."
              className="border-none focus:ring-0 text-sm px-3 h-9 flex-1"
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearch();
              }}
            />
            <Button
              className="rounded-none h-9 px-4 bg-gray-900 text-white hover:bg-gray-800"
              onClick={handleSearch}
            >
              <Search size={16} />
            </Button>
          </div>

          {search && (
            <div className="absolute top-10 w-full bg-white border border-gray-200 shadow-lg rounded-md z-50">
              {recommended.length > 0 ? (
                recommended.slice(0, 4).map((item) => (
                  <Link
                    key={item.id}
                    href={`/customize/${item.id}`}
                    className="block px-3 py-2 text-sm hover:bg-gray-50 border-b last:border-b-0"
                    onClick={() => setSearch("")}
                  >
                    {item.name}
                  </Link>
                ))
              ) : (
                <div className="px-3 py-2 text-sm text-gray-500">
                  No results found
                </div>
              )}
            </div>
          )}
        </div>

        {/* 🛒 Icons + Customize Button - Right */}
        <div className="flex items-center space-x-1 sm:space-x-2">
          {/* Mobile Search Button */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <Search size={20} className="text-gray-700" />
          </button>

          {/* Customize Button - Hidden on smallest screens, visible on xs+ */}
          <Button
            onClick={handleCustomizeClick}
            className={`hidden xs:flex ${buttonColor} hover:${
              buttonColor === "bg-green-500" ? "bg-green-600" : "bg-red-600"
            } text-white text-xs font-bold py-2 px-3 rounded-lg shadow-lg transition-all duration-1000 animate-bounce mx-1`}
            size="sm"
          >
            <Sparkles className="w-3 h-3 mr-1" />
            Customize
          </Button>

          {/* Wishlist */}
          <div className="relative p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
            <Heart className="w-5 h-5 text-gray-700" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </div>

          {/* Cart */}
          <Sheet>
            <SheetTrigger asChild>
              <div className="relative p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
                <ShoppingCart className="w-5 h-5 text-gray-700" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:w-96">
              <SheetHeader>
                <SheetTitle>Your Cart ({cartCount} items)</SheetTitle>
              </SheetHeader>
              <div className="mt-4">
                <Cart />
              </div>
            </SheetContent>
          </Sheet>

          {/* User */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
                <User className="w-5 h-5 text-gray-700" />
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-48" align="end">
              <DropdownMenuLabel>Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/auth/login">Login</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/auth/register">Register</Link>
              </DropdownMenuItem>
              <DropdownMenuItem>Orders</DropdownMenuItem>
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-red-600">
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* 🔹 Mobile Search Overlay */}
      {isSearchOpen && (
        <div className="md:hidden fixed inset-0 bg-white z-50 p-4">
          <div className="flex items-center gap-2 mb-4">
            <button
              onClick={() => setIsSearchOpen(false)}
              className="p-2 rounded-lg hover:bg-gray-100"
            >
              <X size={20} />
            </button>
            <div className="flex-1">
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search sportswear..."
                className="w-full h-10"
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSearch();
                }}
              />
            </div>
            <Button onClick={handleSearch} className="h-10">
              <Search size={16} />
            </Button>
          </div>

          {search && (
            <div className="border border-gray-200 rounded-lg">
              {recommended.length > 0 ? (
                recommended.slice(0, 6).map((item) => (
                  <Link
                    key={item.id}
                    href={`/customize/${item.id}`}
                    className="block px-3 py-3 text-sm hover:bg-gray-50 border-b last:border-b-0"
                    onClick={() => {
                      setSearch("");
                      setIsSearchOpen(false);
                    }}
                  >
                    {item.name}
                  </Link>
                ))
              ) : (
                <div className="px-3 py-3 text-sm text-gray-500 text-center">
                  No results found
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* 🔹 Categories Nav - Compact & Responsive */}
      <div className="px-3 sm:px-4 py-2 hidden md:block border-t border-gray-100">
        <div className="flex items-center justify-between">
          <nav className="flex flex-wrap items-center gap-4 text-sm font-medium text-gray-700">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-md text-sm">
                  <Menu size={16} className="mr-2" />
                  Categories
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56">
                {categories.map((c) => (
                  <DropdownMenuItem key={c.id} asChild className="text-sm">
                    <Link href="/componets/Sportsware">{c.name}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {categories.slice(0, 4).map((c) => (
              <Link
                key={c.id}
                href="/componets/Sportsware"
                className="hover:text-black whitespace-nowrap transition-colors"
              >
                {c.name}
              </Link>
            ))}

            <Link
              href="/SALENOW"
              className="hover:text-red-600 font-medium whitespace-nowrap transition-colors"
            >
              Sale
            </Link>
          </nav>

          {/* Desktop Customize Button */}
          <Button
            onClick={handleCustomizeClick}
            className={`${buttonColor} hover:${
              buttonColor === "bg-green-500" ? "bg-green-600" : "bg-red-600"
            } text-white text-sm font-bold py-2 px-4 rounded-lg shadow-lg transition-all duration-1000 animate-bounce hidden lg:flex`}
            size="sm"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            Customize Now
          </Button>
        </div>
      </div>

      {/* 🔹 Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-xl fixed inset-0 top-0 z-50 overflow-y-auto">
          <div className="p-4">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <Link
                href="/"
                className="flex items-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Image
                  src={Logo}
                  alt="Marsha Sportswear Logo"
                  width={60}
                  height={60}
                  className="object-contain"
                />
              </Link>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                <X size={24} />
              </button>
            </div>

            {/* Mobile Customize Button */}
            <Button
              onClick={() => {
                handleCustomizeClick();
                setIsMobileMenuOpen(false);
              }}
              className={`w-full ${buttonColor} hover:${
                buttonColor === "bg-green-500" ? "bg-green-600" : "bg-red-600"
              } text-white font-bold py-3 rounded-lg shadow-lg transition-all duration-1000 animate-bounce mb-6 text-base`}
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Customize Now
            </Button>

            {/* Mobile Categories */}
            <div className="space-y-1 mb-6">
              <div className="font-semibold text-gray-900 text-lg mb-3">
                Categories
              </div>
              {categories.map((c) => (
                <Link
                  key={c.id}
                  href="/componets/Sportsware"
                  className="block py-3 px-4 text-base text-gray-700 hover:bg-gray-100 rounded-lg border-b border-gray-100 last:border-b-0"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {c.name}
                </Link>
              ))}
              <Link
                href="/SALENOW"
                className="block py-3 px-4 text-base text-red-600 font-medium hover:bg-gray-100 rounded-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Sale
              </Link>
            </div>

            {/* Mobile Account Links */}
            <div className="border-t border-gray-200 pt-4">
              <div className="space-y-1">
                <Link
                  href="/auth/login"
                  className="block py-3 px-4 text-base text-gray-700 hover:bg-gray-100 rounded-lg"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  href="/auth/register"
                  className="block py-3 px-4 text-base text-gray-700 hover:bg-gray-100 rounded-lg"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Register
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
