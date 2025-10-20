import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext"; // ✅ import CartProvider
import Footer from "@/app/componets/footer.jsx"; 
import { CustomizationProvider } from "@/app/context/CustomizationContext.jsx";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Marsha Sportware",
  description: "Marsha Sportwar is now for You",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50`}
      >
        {/* Wrap app with both AuthProvider and CartProvider */}
        <AuthProvider>
          <CartProvider>
            <CustomizationProvider>{children}</CustomizationProvider>
          </CartProvider>
        </AuthProvider>
        <Footer />
      </body>
    </html>
  );
}
