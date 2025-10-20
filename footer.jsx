"use client";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaArrowRight,
  FaEnvelope,
  FaShieldAlt,
  FaTruck,
  FaHeadset,
  FaAward,
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
  FaCcApplePay,
  FaCcAmex,
  FaCreditCard,
  FaArrowUp,
} from "react-icons/fa";
import { SiGooglepay } from "react-icons/si";
import { useState, useEffect, useMemo } from "react";
import dynamic from "next/dynamic";

// Custom hook for newsletter
const useNewsletter = () => {
  const [email, setEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setError("");

    // Validation
    if (!email) {
      setError("Please enter your email address");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setIsSubscribing(true);
    try {
      // Simulate API call - replace with actual subscription service
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("Subscribed:", email);
      setIsSubscribed(true);
      setEmail("");

      // Auto hide success message after 5 seconds
      setTimeout(() => setIsSubscribed(false), 5000);
    } catch (err) {
      setError("Subscription failed. Please try again.");
    } finally {
      setIsSubscribing(false);
    }
  };

  return {
    email,
    setEmail,
    isSubscribing,
    isSubscribed,
    error,
    handleSubscribe,
  };
};

// Back to Top Component
const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    isVisible && (
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 bg-green-600 hover:bg-green-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 z-50 transform hover:scale-110"
        aria-label="Back to top"
      >
        <FaArrowUp className="text-lg" />
      </button>
    )
  );
};

// Structured Data for SEO
const StructuredData = () => {
  const socialIcons = [
    {
      Icon: FaFacebookF,
      label: "Facebook",
      bgColor: "hover:bg-blue-600",
      link: "https://facebook.com/marchasport",
    },
    {
      Icon: FaInstagram,
      label: "Instagram",
      bgColor: "hover:bg-pink-600",
      link: "https://instagram.com/marchasport",
    },
    {
      Icon: FaTwitter,
      label: "Twitter",
      bgColor: "hover:bg-blue-500",
      link: "https://twitter.com/marchasport",
    },
    {
      Icon: FaYoutube,
      label: "YouTube",
      bgColor: "hover:bg-red-600",
      link: "https://youtube.com/marchasport",
    },
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "MARCHASPORT",
    description:
      "Premium sportswear designed for champions. Elevate your game with high-performance athletic wear trusted by professionals worldwide.",
    url: "https://marchasport.com",
    logo: "https://marchasport.com/logo.png",
    sameAs: socialIcons.map((icon) => icon.link),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+1-555-123-4567",
      contactType: "customer service",
      areaServed: "US",
      availableLanguage: ["en", "es"],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
};

export default function Footer() {
  const newsletter = useNewsletter();

  // Memoized static data for performance
  const footerData = useFooterData();

  return (
    <>
      <footer className="bg-white text-gray-700 relative border-t border-gray-200">
        <StructuredData />

        {/* Trust Badges */}
        <TrustBadges features={footerData.features} />

        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            {/* Brand Info */}
            <BrandSection socialIcons={footerData.socialIcons} />

            {/* Quick Links */}
            <LinkSection title="Shop Now" links={footerData.quickLinks} />

            {/* Support Links */}
            <LinkSection title="Support" links={footerData.supportLinks} />

            {/* Newsletter & Payment */}
            <NewsletterSection
              newsletter={newsletter}
              paymentMethods={footerData.paymentMethods}
            />
          </div>
        </div>

        {/* Bottom Bar */}
        <BottomBar policyLinks={footerData.policyLinks} />
      </footer>

      <BackToTop />
    </>
  );
}

// Trust Badges Component
const TrustBadges = ({ features }) => (
  <div className="bg-gray-50 border-b border-gray-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {features.map(({ Icon, text }, index) => (
          <div
            key={index}
            className="flex items-center justify-center gap-3 text-sm"
          >
            <div className="bg-green-600 p-2 rounded-full">
              <Icon className="text-white text-sm" />
            </div>
            <span className="text-gray-700 font-medium">{text}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Brand Section Component
const BrandSection = ({ socialIcons }) => (
  <div className="space-y-6">
    <h3 className="text-3xl font-bold text-green-600 tracking-wide">
      MARCHASPORT
    </h3>
    <p className="text-gray-600 text-sm leading-relaxed">
      Premium sportswear designed for champions. Elevate your game with
      high-performance athletic wear trusted by professionals worldwide.
    </p>
    <div className="flex gap-3">
      {socialIcons.map(({ Icon, label, bgColor, link }) => (
        <a
          key={label}
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Follow us on ${label}`}
          className={`p-3 bg-gray-100 ${bgColor} text-gray-700 rounded-xl transition-all duration-300 transform hover:scale-110 hover:shadow-lg hover:text-white`}
        >
          <Icon className="text-lg" />
        </a>
      ))}
    </div>
  </div>
);

// Link Section Component (reusable for both Quick Links and Support Links)
const LinkSection = ({ title, links }) => (
  <div>
    <h3 className="text-xl font-bold text-gray-900 uppercase tracking-wider mb-4">
      {title}
    </h3>
    <ul className="space-y-3">
      {links.map(({ name, href }) => (
        <li key={name}>
          <Link
            href={href}
            className="text-gray-600 hover:text-green-600 transition-all duration-300 flex items-center gap-3 group py-1"
          >
            <div className="w-2 h-2 bg-green-600 rounded-full opacity-0 group-hover:opacity-100 transition" />
            <span className="group-hover:translate-x-2 transition-transform">
              {name}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

// Newsletter Section Component
const NewsletterSection = ({ newsletter, paymentMethods }) => {
  const {
    email,
    setEmail,
    isSubscribing,
    isSubscribed,
    error,
    handleSubscribe,
  } = newsletter;

  return (
    <div>
      <h3 className="text-xl font-bold text-gray-900 uppercase tracking-wider mb-4">
        Stay Updated
      </h3>

      {/* Success Message */}
      {isSubscribed && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center animate-fade-in">
          <FaEnvelope className="text-green-600 text-2xl mx-auto mb-2" />
          <p className="text-green-700 font-semibold mb-2">
            Welcome to the MARCHASPORT family!
          </p>
          <p className="text-green-600 text-sm">
            You'll receive exclusive offers and updates.
          </p>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-center mb-3">
          <p className="text-red-600 text-sm">{error}</p>
        </div>
      )}

      {/* Newsletter Form */}
      {!isSubscribed && (
        <form onSubmit={handleSubscribe} className="space-y-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-700 placeholder-gray-500 focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition-colors duration-300"
            aria-label="Email address for newsletter subscription"
          />
          <button
            type="submit"
            disabled={isSubscribing}
            aria-label="Subscribe to newsletter"
            className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white py-3 px-6 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-3 disabled:cursor-not-allowed hover:shadow-lg"
          >
            {isSubscribing ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Subscribing...
              </>
            ) : (
              <>
                Subscribe <FaArrowRight />
              </>
            )}
          </button>
        </form>
      )}

      {/* Payment Methods */}
      <div className="mt-6">
        <h4 className="text-sm font-semibold text-gray-600 mb-3 uppercase tracking-wide">
          We Accept
        </h4>
        <div className="grid grid-cols-4 gap-2">
          {paymentMethods.map(({ name, Icon, color }) => (
            <div
              key={name}
              className="bg-white border border-gray-300 rounded-lg p-2 flex items-center justify-center hover:scale-105 transition-transform duration-200 shadow-sm"
              title={name}
            >
              <Icon className={`text-2xl ${color}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Bottom Bar Component
const BottomBar = ({ policyLinks }) => (
  <div className="border-t border-gray-200 bg-gray-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col lg:flex-row justify-between items-center gap-4">
      <div className="text-gray-600 text-sm text-center lg:text-left">
        © {new Date().getFullYear()}{" "}
        <span className="text-green-600 font-bold">MARCHASPORT</span>. All
        rights reserved.
      </div>
      <div className="flex flex-wrap justify-center gap-4">
        {policyLinks.map(({ name, href }) => (
          <Link
            key={name}
            href={href}
            className="text-gray-600 hover:text-green-600 text-sm transition duration-300 hover:underline"
          >
            {name}
          </Link>
        ))}
      </div>
    </div>
  </div>
);

// Custom hook for footer data
const useFooterData = () => {
  const socialIcons = useMemo(
    () => [
      {
        Icon: FaFacebookF,
        label: "Facebook",
        bgColor: "hover:bg-blue-600",
        link: "https://facebook.com/marchasport",
      },
      {
        Icon: FaInstagram,
        label: "Instagram",
        bgColor: "hover:bg-pink-600",
        link: "https://instagram.com/marchasport",
      },
      {
        Icon: FaTwitter,
        label: "Twitter",
        bgColor: "hover:bg-blue-500",
        link: "https://twitter.com/marchasport",
      },
      {
        Icon: FaYoutube,
        label: "YouTube",
        bgColor: "hover:bg-red-600",
        link: "https://youtube.com/marchasport",
      },
    ],
    []
  );

  const quickLinks = useMemo(
    () => [
      { name: "New Arrivals", href: "/new-arrivals" },
      { name: "Best Sellers", href: "/best-sellers" },
      { name: "Custom Uniforms", href: "/custom-uniforms" },
      { name: "Team Orders", href: "/team-orders" },
      { name: "Size Guide", href: "/size-guide" },
      { name: "Package Deals", href: "/package-deals" },
      { name: "Clearance Sale", href: "/clearance" },
      { name: "Gift Cards", href: "/gift-cards" },
    ],
    []
  );

  const supportLinks = useMemo(
    () => [
      { name: "FAQ", href: "/faq" },
      { name: "Shipping Information", href: "/shipping" },
      { name: "Returns & Exchanges", href: "/returns" },
      { name: "Warranty", href: "/warranty" },
      { name: "Size Chart", href: "/size-chart" },
      { name: "Track Your Order", href: "/track-order" },
      { name: "Contact Support", href: "/contact" },
      { name: "Care Instructions", href: "/care" },
    ],
    []
  );

  const features = useMemo(
    () => [
      { Icon: FaTruck, text: "Free Shipping Over $99" },
      { Icon: FaShieldAlt, text: "2-Year Warranty" },
      { Icon: FaHeadset, text: "24/7 Support" },
      { Icon: FaAward, text: "Quality Guarantee" },
    ],
    []
  );

  const paymentMethods = useMemo(
    () => [
      { name: "Visa", Icon: FaCcVisa, color: "text-[#1A1F71]" },
      { name: "Mastercard", Icon: FaCcMastercard, color: "text-[#EB001B]" },
      { name: "PayPal", Icon: FaCcPaypal, color: "text-[#003087]" },
      { name: "Apple Pay", Icon: FaCcApplePay, color: "text-black" },
      { name: "Google Pay", Icon: SiGooglepay, color: "text-[#5F6368]" },
      { name: "Amex", Icon: FaCcAmex, color: "text-[#2E77BC]" },
      { name: "Secure", Icon: FaCreditCard, color: "text-green-600" },
    ],
    []
  );

  const policyLinks = useMemo(
    () => [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Shipping Policy", href: "/shipping-policy" },
      { name: "Refund Policy", href: "/refund-policy" },
      { name: "Cookie Policy", href: "/cookies" },
      { name: "Accessibility", href: "/accessibility" },
    ],
    []
  );

  return {
    socialIcons,
    quickLinks,
    supportLinks,
    features,
    paymentMethods,
    policyLinks,
  };
};
