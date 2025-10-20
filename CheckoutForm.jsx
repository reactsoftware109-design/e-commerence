"use client";

import { useState, useEffect, useCallback, useReducer } from "react";
import { useCart } from "@/app/context/CartContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Truck,
  CreditCard,
  Globe,
  CheckCircle2,
  Mail,
  Shield,
  Lock,
  MapPin,
  AlertCircle,
} from "lucide-react";

// Complete country data with dial codes
const COUNTRIES = [
  { code: "AF", name: "Afghanistan", dialCode: "+93" },
  { code: "AL", name: "Albania", dialCode: "+355" },
  { code: "DZ", name: "Algeria", dialCode: "+213" },
  { code: "AS", name: "American Samoa", dialCode: "+1" },
  { code: "AD", name: "Andorra", dialCode: "+376" },
  { code: "AO", name: "Angola", dialCode: "+244" },
  { code: "AI", name: "Anguilla", dialCode: "+1" },
  { code: "AG", name: "Antigua and Barbuda", dialCode: "+1" },
  { code: "AR", name: "Argentina", dialCode: "+54" },
  { code: "AM", name: "Armenia", dialCode: "+374" },
  { code: "AW", name: "Aruba", dialCode: "+297" },
  { code: "AU", name: "Australia", dialCode: "+61" },
  { code: "AT", name: "Austria", dialCode: "+43" },
  { code: "AZ", name: "Azerbaijan", dialCode: "+994" },
  { code: "BS", name: "Bahamas", dialCode: "+1" },
  { code: "BH", name: "Bahrain", dialCode: "+973" },
  { code: "BD", name: "Bangladesh", dialCode: "+880" },
  { code: "BB", name: "Barbados", dialCode: "+1" },
  { code: "BY", name: "Belarus", dialCode: "+375" },
  { code: "BE", name: "Belgium", dialCode: "+32" },
  { code: "BZ", name: "Belize", dialCode: "+501" },
  { code: "BJ", name: "Benin", dialCode: "+229" },
  { code: "BT", name: "Bhutan", dialCode: "+975" },
  { code: "BO", name: "Bolivia", dialCode: "+591" },
  { code: "BA", name: "Bosnia and Herzegovina", dialCode: "+387" },
  { code: "BW", name: "Botswana", dialCode: "+267" },
  { code: "BR", name: "Brazil", dialCode: "+55" },
  { code: "BN", name: "Brunei", dialCode: "+673" },
  { code: "BG", name: "Bulgaria", dialCode: "+359" },
  { code: "BF", name: "Burkina Faso", dialCode: "+226" },
  { code: "BI", name: "Burundi", dialCode: "+257" },
  { code: "KH", name: "Cambodia", dialCode: "+855" },
  { code: "CM", name: "Cameroon", dialCode: "+237" },
  { code: "CA", name: "Canada", dialCode: "+1" },
  { code: "CV", name: "Cape Verde", dialCode: "+238" },
  { code: "CF", name: "Central African Republic", dialCode: "+236" },
  { code: "TD", name: "Chad", dialCode: "+235" },
  { code: "CL", name: "Chile", dialCode: "+56" },
  { code: "CN", name: "China", dialCode: "+86" },
  { code: "CO", name: "Colombia", dialCode: "+57" },
  { code: "KM", name: "Comoros", dialCode: "+269" },
  { code: "CG", name: "Congo", dialCode: "+242" },
  { code: "CD", name: "Congo, Democratic Republic", dialCode: "+243" },
  { code: "CK", name: "Cook Islands", dialCode: "+682" },
  { code: "CR", name: "Costa Rica", dialCode: "+506" },
  { code: "HR", name: "Croatia", dialCode: "+385" },
  { code: "CU", name: "Cuba", dialCode: "+53" },
  { code: "CY", name: "Cyprus", dialCode: "+357" },
  { code: "CZ", name: "Czech Republic", dialCode: "+420" },
  { code: "DK", name: "Denmark", dialCode: "+45" },
  { code: "DJ", name: "Djibouti", dialCode: "+253" },
  { code: "DM", name: "Dominica", dialCode: "+1" },
  { code: "DO", name: "Dominican Republic", dialCode: "+1" },
  { code: "EC", name: "Ecuador", dialCode: "+593" },
  { code: "EG", name: "Egypt", dialCode: "+20" },
  { code: "SV", name: "El Salvador", dialCode: "+503" },
  { code: "GQ", name: "Equatorial Guinea", dialCode: "+240" },
  { code: "ER", name: "Eritrea", dialCode: "+291" },
  { code: "EE", name: "Estonia", dialCode: "+372" },
  { code: "ET", name: "Ethiopia", dialCode: "+251" },
  { code: "FK", name: "Falkland Islands", dialCode: "+500" },
  { code: "FO", name: "Faroe Islands", dialCode: "+298" },
  { code: "FJ", name: "Fiji", dialCode: "+679" },
  { code: "FI", name: "Finland", dialCode: "+358" },
  { code: "FR", name: "France", dialCode: "+33" },
  { code: "PF", name: "French Polynesia", dialCode: "+689" },
  { code: "GA", name: "Gabon", dialCode: "+241" },
  { code: "GM", name: "Gambia", dialCode: "+220" },
  { code: "GE", name: "Georgia", dialCode: "+995" },
  { code: "DE", name: "Germany", dialCode: "+49" },
  { code: "GH", name: "Ghana", dialCode: "+233" },
  { code: "GI", name: "Gibraltar", dialCode: "+350" },
  { code: "GR", name: "Greece", dialCode: "+30" },
  { code: "GL", name: "Greenland", dialCode: "+299" },
  { code: "GD", name: "Grenada", dialCode: "+1" },
  { code: "GU", name: "Guam", dialCode: "+1" },
  { code: "GT", name: "Guatemala", dialCode: "+502" },
  { code: "GN", name: "Guinea", dialCode: "+224" },
  { code: "GW", name: "Guinea-Bissau", dialCode: "+245" },
  { code: "GY", name: "Guyana", dialCode: "+592" },
  { code: "HT", name: "Haiti", dialCode: "+509" },
  { code: "HN", name: "Honduras", dialCode: "+504" },
  { code: "HK", name: "Hong Kong", dialCode: "+852" },
  { code: "HU", name: "Hungary", dialCode: "+36" },
  { code: "IS", name: "Iceland", dialCode: "+354" },
  { code: "IN", name: "India", dialCode: "+91" },
  { code: "ID", name: "Indonesia", dialCode: "+62" },
  { code: "IR", name: "Iran", dialCode: "+98" },
  { code: "IQ", name: "Iraq", dialCode: "+964" },
  { code: "IE", name: "Ireland", dialCode: "+353" },
  { code: "IL", name: "Israel", dialCode: "+972" },
  { code: "IT", name: "Italy", dialCode: "+39" },
  { code: "JM", name: "Jamaica", dialCode: "+1" },
  { code: "JP", name: "Japan", dialCode: "+81" },
  { code: "JO", name: "Jordan", dialCode: "+962" },
  { code: "KZ", name: "Kazakhstan", dialCode: "+7" },
  { code: "KE", name: "Kenya", dialCode: "+254" },
  { code: "KI", name: "Kiribati", dialCode: "+686" },
  { code: "KW", name: "Kuwait", dialCode: "+965" },
  { code: "KG", name: "Kyrgyzstan", dialCode: "+996" },
  { code: "LA", name: "Laos", dialCode: "+856" },
  { code: "LV", name: "Latvia", dialCode: "+371" },
  { code: "LB", name: "Lebanon", dialCode: "+961" },
  { code: "LS", name: "Lesotho", dialCode: "+266" },
  { code: "LR", name: "Liberia", dialCode: "+231" },
  { code: "LY", name: "Libya", dialCode: "+218" },
  { code: "LI", name: "Liechtenstein", dialCode: "+423" },
  { code: "LT", name: "Lithuania", dialCode: "+370" },
  { code: "LU", name: "Luxembourg", dialCode: "+352" },
  { code: "MO", name: "Macau", dialCode: "+853" },
  { code: "MK", name: "Macedonia", dialCode: "+389" },
  { code: "MG", name: "Madagascar", dialCode: "+261" },
  { code: "MW", name: "Malawi", dialCode: "+265" },
  { code: "MY", name: "Malaysia", dialCode: "+60" },
  { code: "MV", name: "Maldives", dialCode: "+960" },
  { code: "ML", name: "Mali", dialCode: "+223" },
  { code: "MT", name: "Malta", dialCode: "+356" },
  { code: "MH", name: "Marshall Islands", dialCode: "+692" },
  { code: "MR", name: "Mauritania", dialCode: "+222" },
  { code: "MU", name: "Mauritius", dialCode: "+230" },
  { code: "MX", name: "Mexico", dialCode: "+52" },
  { code: "FM", name: "Micronesia", dialCode: "+691" },
  { code: "MD", name: "Moldova", dialCode: "+373" },
  { code: "MC", name: "Monaco", dialCode: "+377" },
  { code: "MN", name: "Mongolia", dialCode: "+976" },
  { code: "ME", name: "Montenegro", dialCode: "+382" },
  { code: "MA", name: "Morocco", dialCode: "+212" },
  { code: "MZ", name: "Mozambique", dialCode: "+258" },
  { code: "MM", name: "Myanmar", dialCode: "+95" },
  { code: "NA", name: "Namibia", dialCode: "+264" },
  { code: "NR", name: "Nauru", dialCode: "+674" },
  { code: "NP", name: "Nepal", dialCode: "+977" },
  { code: "NL", name: "Netherlands", dialCode: "+31" },
  { code: "NZ", name: "New Zealand", dialCode: "+64" },
  { code: "NI", name: "Nicaragua", dialCode: "+505" },
  { code: "NE", name: "Niger", dialCode: "+227" },
  { code: "NG", name: "Nigeria", dialCode: "+234" },
  { code: "NU", name: "Niue", dialCode: "+683" },
  { code: "NF", name: "Norfolk Island", dialCode: "+672" },
  { code: "KP", name: "North Korea", dialCode: "+850" },
  { code: "NO", name: "Norway", dialCode: "+47" },
  { code: "OM", name: "Oman", dialCode: "+968" },
  { code: "PK", name: "Pakistan", dialCode: "+92" },
  { code: "PW", name: "Palau", dialCode: "+680" },
  { code: "PS", name: "Palestine", dialCode: "+970" },
  { code: "PA", name: "Panama", dialCode: "+507" },
  { code: "PG", name: "Papua New Guinea", dialCode: "+675" },
  { code: "PY", name: "Paraguay", dialCode: "+595" },
  { code: "PE", name: "Peru", dialCode: "+51" },
  { code: "PH", name: "Philippines", dialCode: "+63" },
  { code: "PL", name: "Poland", dialCode: "+48" },
  { code: "PT", name: "Portugal", dialCode: "+351" },
  { code: "PR", name: "Puerto Rico", dialCode: "+1" },
  { code: "QA", name: "Qatar", dialCode: "+974" },
  { code: "RO", name: "Romania", dialCode: "+40" },
  { code: "RU", name: "Russia", dialCode: "+7" },
  { code: "RW", name: "Rwanda", dialCode: "+250" },
  { code: "WS", name: "Samoa", dialCode: "+685" },
  { code: "SM", name: "San Marino", dialCode: "+378" },
  { code: "ST", name: "Sao Tome and Principe", dialCode: "+239" },
  { code: "SA", name: "Saudi Arabia", dialCode: "+966" },
  { code: "SN", name: "Senegal", dialCode: "+221" },
  { code: "RS", name: "Serbia", dialCode: "+381" },
  { code: "SC", name: "Seychelles", dialCode: "+248" },
  { code: "SL", name: "Sierra Leone", dialCode: "+232" },
  { code: "SG", name: "Singapore", dialCode: "+65" },
  { code: "SK", name: "Slovakia", dialCode: "+421" },
  { code: "SI", name: "Slovenia", dialCode: "+386" },
  { code: "SB", name: "Solomon Islands", dialCode: "+677" },
  { code: "SO", name: "Somalia", dialCode: "+252" },
  { code: "ZA", name: "South Africa", dialCode: "+27" },
  { code: "KR", name: "South Korea", dialCode: "+82" },
  { code: "ES", name: "Spain", dialCode: "+34" },
  { code: "LK", name: "Sri Lanka", dialCode: "+94" },
  { code: "SD", name: "Sudan", dialCode: "+249" },
  { code: "SR", name: "Suriname", dialCode: "+597" },
  { code: "SZ", name: "Swaziland", dialCode: "+268" },
  { code: "SE", name: "Sweden", dialCode: "+46" },
  { code: "CH", name: "Switzerland", dialCode: "+41" },
  { code: "SY", name: "Syria", dialCode: "+963" },
  { code: "TW", name: "Taiwan", dialCode: "+886" },
  { code: "TJ", name: "Tajikistan", dialCode: "+992" },
  { code: "TZ", name: "Tanzania", dialCode: "+255" },
  { code: "TH", name: "Thailand", dialCode: "+66" },
  { code: "TG", name: "Togo", dialCode: "+228" },
  { code: "TO", name: "Tonga", dialCode: "+676" },
  { code: "TT", name: "Trinidad and Tobago", dialCode: "+1" },
  { code: "TN", name: "Tunisia", dialCode: "+216" },
  { code: "TR", name: "Turkey", dialCode: "+90" },
  { code: "TM", name: "Turkmenistan", dialCode: "+993" },
  { code: "TV", name: "Tuvalu", dialCode: "+688" },
  { code: "UG", name: "Uganda", dialCode: "+256" },
  { code: "UA", name: "Ukraine", dialCode: "+380" },
  { code: "AE", name: "United Arab Emirates", dialCode: "+971" },
  { code: "GB", name: "United Kingdom", dialCode: "+44" },
  { code: "US", name: "United States", dialCode: "+1" },
  { code: "UY", name: "Uruguay", dialCode: "+598" },
  { code: "UZ", name: "Uzbekistan", dialCode: "+998" },
  { code: "VU", name: "Vanuatu", dialCode: "+678" },
  { code: "VA", name: "Vatican City", dialCode: "+379" },
  { code: "VE", name: "Venezuela", dialCode: "+58" },
  { code: "VN", name: "Vietnam", dialCode: "+84" },
  { code: "YE", name: "Yemen", dialCode: "+967" },
  { code: "ZM", name: "Zambia", dialCode: "+260" },
  { code: "ZW", name: "Zimbabwe", dialCode: "+263" },
];

// Error messages
const ERROR_MESSAGES = {
  email: {
    required: "Email is required",
    invalid: "Please enter a valid email address",
  },
  phone: {
    required: "Phone number is required",
    invalid:
      "Please enter a valid phone number (at least 7 digits after country code)",
  },
  required: "This field is required",
};

// Payment methods
const PAYMENT_METHODS = [
  {
    id: "card",
    name: "Credit/Debit Card",
    icon: "💳",
    desc: "Pay securely with your card",
  },
  {
    id: "paypal",
    name: "PayPal",
    icon: "🔵",
    desc: "Fast and secure payment",
  },
  {
    id: "applepay",
    name: "Apple Pay",
    icon: "📱",
    desc: "Quick payment with Apple Pay",
  },
  {
    id: "upi",
    name: "UPI",
    icon: "🇮🇳",
    desc: "Instant payment with UPI",
  },
];

// Form reducer for state management
const formReducer = (state, action) => {
  switch (action.type) {
    case "UPDATE_FIELD":
      return { ...state, [action.field]: action.value };

    case "UPDATE_COUNTRY":
      const newCountry =
        COUNTRIES.find((c) => c.code === action.countryCode) ||
        COUNTRIES.find((c) => c.code === "PK");
      const currentCountry =
        COUNTRIES.find((c) => c.code === state.country) ||
        COUNTRIES.find((c) => c.code === "PK");

      let newPhone = newCountry.dialCode;
      if (state.phone && state.phone.length > currentCountry.dialCode.length) {
        if (state.phone.startsWith(currentCountry.dialCode)) {
          const localNumber = state.phone.slice(currentCountry.dialCode.length);
          newPhone = newCountry.dialCode + localNumber;
        }
      }

      return {
        ...state,
        country: action.countryCode,
        phone: newPhone,
      };

    case "RESET_FORM":
      return {
        email: "",
        firstName: "",
        lastName: "",
        address: "",
        address2: "",
        city: "",
        state: "",
        postalCode: "",
        country: "PK",
        phone: "+92",
      };

    default:
      return state;
  }
};

// Payment Method Component
const PaymentMethodCard = ({ method, selected, onSelect }) => (
  <div
    onClick={() => onSelect(method.id)}
    className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
      selected
        ? "border-blue-500 bg-blue-50 shadow-sm"
        : "border-gray-200 bg-white hover:border-gray-300"
    }`}
    role="radio"
    aria-checked={selected}
    tabIndex={0}
    onKeyDown={(e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onSelect(method.id);
      }
    }}
  >
    <div className="flex items-center gap-3">
      <div className="text-2xl" aria-hidden="true">
        {method.icon}
      </div>
      <div className="flex-1">
        <div className="font-medium text-gray-900">{method.name}</div>
        <div className="text-sm text-gray-600">{method.desc}</div>
      </div>
      <div
        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
          selected ? "bg-blue-500 border-blue-500" : "border-gray-300"
        }`}
      >
        {selected && <div className="w-2 h-2 rounded-full bg-white" />}
      </div>
    </div>
  </div>
);

// Progress Step Component
const ProgressStep = ({ step, label, status, isLast = false }) => (
  <div className="flex items-center gap-3">
    <div
      className={`w-8 h-8 flex items-center justify-center rounded-full border-2 transition-all duration-300 ${
        status === "completed"
          ? "bg-green-500 text-white border-green-500"
          : status === "active"
          ? "bg-blue-600 text-white border-blue-600"
          : "bg-white border-gray-300 text-gray-500"
      }`}
      aria-label={`Step ${step}: ${label} - ${status}`}
    >
      {status === "completed" ? (
        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
      ) : (
        step
      )}
    </div>
    <span
      className={`text-sm font-medium ${
        status === "completed"
          ? "text-green-600"
          : status === "active"
          ? "text-blue-600"
          : "text-gray-500"
      }`}
    >
      {label}
    </span>
    {!isLast && (
      <div
        className={`w-6 h-0.5 ${
          status === "completed" ? "bg-green-500" : "bg-gray-300"
        }`}
        aria-hidden="true"
      />
    )}
  </div>
);

// Debounce function
const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

export default function CheckoutPage() {
  const { cartTotal, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState("card");
  const [formErrors, setFormErrors] = useState({});

  // Form state with reducer
  const [formData, dispatch] = useReducer(formReducer, {
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    address2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "PK",
    phone: "+92",
  });

  // Load saved form data from localStorage
  useEffect(() => {
    const savedFormData = localStorage.getItem("checkoutForm");
    if (savedFormData) {
      try {
        const parsedData = JSON.parse(savedFormData);
        Object.entries(parsedData).forEach(([key, value]) => {
          dispatch({ type: "UPDATE_FIELD", field: key, value });
        });
      } catch (error) {
        console.error("Error loading saved form data:", error);
      }
    }
  }, []);

  // Save form data to localStorage
  useEffect(() => {
    localStorage.setItem("checkoutForm", JSON.stringify(formData));
  }, [formData]);

  // Get current country details
  const getCurrentCountry = useCallback(() => {
    return (
      COUNTRIES.find((c) => c.code === formData.country) ||
      COUNTRIES.find((c) => c.code === "PK")
    );
  }, [formData.country]);

  // Update country
  const handleCountryChange = (e) => {
    const newCountryCode = e.target.value;
    dispatch({ type: "UPDATE_COUNTRY", countryCode: newCountryCode });

    if (formErrors.country) {
      setFormErrors((prev) => ({ ...prev, country: "" }));
    }
  };

  // Handle phone input change
  const handlePhoneChange = (e) => {
    const value = e.target.value;
    const currentDialCode = getCurrentCountry().dialCode;

    if (value.startsWith(currentDialCode) || value === "") {
      dispatch({ type: "UPDATE_FIELD", field: "phone", value });
    } else if (/^\+\d*$/.test(value)) {
      dispatch({ type: "UPDATE_FIELD", field: "phone", value });
    }

    if (formErrors.phone) {
      setFormErrors((prev) => ({ ...prev, phone: "" }));
    }
  };

  // Handle other input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    dispatch({ type: "UPDATE_FIELD", field: name, value });

    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Validation functions
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    const currentDialCode = getCurrentCountry().dialCode;
    const numbersOnly = phone
      .replace(/\D/g, "")
      .replace(currentDialCode.slice(1), "");
    return numbersOnly.length >= 7;
  };

  // Debounced validation
  const debouncedValidation = useCallback(
    debounce((data, errors) => {
      const newErrors = { ...errors };

      if (data.email && !validateEmail(data.email)) {
        newErrors.email = ERROR_MESSAGES.email.invalid;
      }

      if (data.phone && !validatePhone(data.phone)) {
        newErrors.phone = ERROR_MESSAGES.phone.invalid;
      }

      setFormErrors(newErrors);
    }, 500),
    []
  );

  useEffect(() => {
    debouncedValidation(formData, formErrors);
  }, [formData.email, formData.phone, debouncedValidation]);

  const validateForm = () => {
    const errors = {};

    // Email validation
    if (!formData.email) {
      errors.email = ERROR_MESSAGES.email.required;
    } else if (!validateEmail(formData.email)) {
      errors.email = ERROR_MESSAGES.email.invalid;
    }

    // Phone validation
    if (!formData.phone) {
      errors.phone = ERROR_MESSAGES.phone.required;
    } else if (!validatePhone(formData.phone)) {
      errors.phone = ERROR_MESSAGES.phone.invalid;
    }

    // Required fields validation
    const requiredFields = [
      "firstName",
      "lastName",
      "address",
      "city",
      "state",
      "postalCode",
      "country",
    ];

    requiredFields.forEach((field) => {
      if (!formData[field]) {
        errors[field] = ERROR_MESSAGES.required;
      }
    });

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      // Simulate API call
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          paymentMethod: selectedPayment,
          total: cartTotal,
          items: [], // You would get this from cart context
        }),
      });

      if (response.ok) {
        const result = await response.json();
        alert(`Order Placed Successfully! Total: ₹${cartTotal}`);
        dispatch({ type: "RESET_FORM" });
        localStorage.removeItem("checkoutForm");
        clearCart();
        // Redirect to success page
        // window.location.href = '/order-success';
      } else {
        throw new Error("Payment failed");
      }
    } catch (err) {
      alert("Payment failed. Please try again.");
      console.error("Checkout error:", err);
    } finally {
      setLoading(false);
    }
  };

  // Check form completion for progress
  const isContactInfoFilled = useCallback(() => {
    return (
      !!formData.email &&
      validateEmail(formData.email) &&
      !!formData.phone &&
      validatePhone(formData.phone)
    );
  }, [formData.email, formData.phone]);

  const isShippingInfoFilled = useCallback(() => {
    return (
      !!formData.firstName &&
      !!formData.lastName &&
      !!formData.address &&
      !!formData.city &&
      !!formData.state &&
      !!formData.postalCode &&
      !!formData.country
    );
  }, [formData]);

  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    if (isContactInfoFilled() && isShippingInfoFilled()) {
      setCurrentStep(3);
    } else if (isContactInfoFilled()) {
      setCurrentStep(2);
    } else {
      setCurrentStep(1);
    }
  }, [formData, isContactInfoFilled, isShippingInfoFilled]);

  const getStepStatus = (stepIndex) => {
    if (stepIndex < currentStep) return "completed";
    if (stepIndex === currentStep) return "active";
    return "upcoming";
  };

  const currentCountry = getCurrentCountry();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Checkout</h1>
            <p className="text-gray-600">Complete your purchase securely</p>
          </div>

          {/* Progress Bar */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            {["Cart", "Information", "Shipping", "Payment"].map((step, i) => (
              <ProgressStep
                key={step}
                step={i + 1}
                label={step}
                status={getStepStatus(i)}
                isLast={i === 3}
              />
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Contact Information */}
            <section className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-3">
                <div
                  className="bg-blue-100 p-2 rounded-full"
                  aria-hidden="true"
                >
                  <Mail className="w-4 h-4 text-blue-600" />
                </div>
                <span>Contact Information</span>
                {isContactInfoFilled() && (
                  <CheckCircle2
                    className="w-5 h-5 text-green-500 ml-auto"
                    aria-label="Contact information completed"
                  />
                )}
              </h2>

              <div className="space-y-4">
                {/* Email */}
                <div>
                  <Label
                    htmlFor="email"
                    className="text-sm font-medium text-gray-700 mb-2 block"
                  >
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your@email.com"
                    className={`border-gray-300 h-10 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      formErrors.email ? "border-red-500" : ""
                    }`}
                    aria-describedby={
                      formErrors.email ? "email-error" : undefined
                    }
                    aria-invalid={!!formErrors.email}
                  />
                  {formErrors.email && (
                    <p
                      id="email-error"
                      className="text-red-500 text-xs mt-1 flex items-center gap-1"
                    >
                      <AlertCircle className="w-3 h-3" aria-hidden="true" />
                      {formErrors.email}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <Label
                    htmlFor="phone"
                    className="text-sm font-medium text-gray-700 mb-2 block"
                  >
                    Phone Number *
                    <span className="text-green-600 ml-2">
                      Current: {currentCountry.dialCode} ({currentCountry.name})
                    </span>
                  </Label>
                  <div className="relative">
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handlePhoneChange}
                      placeholder={`${currentCountry.dialCode} XXX XXX XXXX`}
                      className={`border-gray-300 h-10 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pl-20 ${
                        formErrors.phone ? "border-red-500" : ""
                      }`}
                      aria-describedby={
                        formErrors.phone ? "phone-error" : undefined
                      }
                      aria-invalid={!!formErrors.phone}
                    />
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-600 text-sm font-medium">
                      {currentCountry.dialCode}
                    </div>
                  </div>
                  {formErrors.phone && (
                    <p
                      id="phone-error"
                      className="text-red-500 text-xs mt-1 flex items-center gap-1"
                    >
                      <AlertCircle className="w-3 h-3" aria-hidden="true" />
                      {formErrors.phone}
                    </p>
                  )}
                  <p className="text-xs text-gray-500 mt-1">
                    Country code will auto-update when you change country below
                  </p>
                </div>
              </div>
            </section>

            {/* Shipping Address */}
            <section className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-3">
                <div
                  className="bg-green-100 p-2 rounded-full"
                  aria-hidden="true"
                >
                  <MapPin className="w-4 h-4 text-green-600" />
                </div>
                <span>Shipping Address</span>
                {isShippingInfoFilled() && (
                  <CheckCircle2
                    className="w-5 h-5 text-green-500 ml-auto"
                    aria-label="Shipping information completed"
                  />
                )}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Input
                    name="firstName"
                    placeholder="First Name *"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className={`border-gray-300 h-10 text-sm ${
                      formErrors.firstName ? "border-red-500" : ""
                    }`}
                    aria-describedby={
                      formErrors.firstName ? "firstName-error" : undefined
                    }
                    aria-invalid={!!formErrors.firstName}
                  />
                  {formErrors.firstName && (
                    <p
                      id="firstName-error"
                      className="text-red-500 text-xs mt-1"
                    >
                      {formErrors.firstName}
                    </p>
                  )}
                </div>
                <div>
                  <Input
                    name="lastName"
                    placeholder="Last Name *"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className={`border-gray-300 h-10 text-sm ${
                      formErrors.lastName ? "border-red-500" : ""
                    }`}
                    aria-describedby={
                      formErrors.lastName ? "lastName-error" : undefined
                    }
                    aria-invalid={!!formErrors.lastName}
                  />
                  {formErrors.lastName && (
                    <p
                      id="lastName-error"
                      className="text-red-500 text-xs mt-1"
                    >
                      {formErrors.lastName}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <Input
                  name="address"
                  placeholder="Street Address *"
                  value={formData.address}
                  onChange={handleInputChange}
                  className={`border-gray-300 h-10 text-sm ${
                    formErrors.address ? "border-red-500" : ""
                  }`}
                  aria-describedby={
                    formErrors.address ? "address-error" : undefined
                  }
                  aria-invalid={!!formErrors.address}
                />
                {formErrors.address && (
                  <p id="address-error" className="text-red-500 text-xs mt-1">
                    {formErrors.address}
                  </p>
                )}
              </div>

              <Input
                name="address2"
                placeholder="Apartment, suite, etc. (Optional)"
                value={formData.address2}
                onChange={handleInputChange}
                className="mt-4 border-gray-300 h-10 text-sm"
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                <div>
                  <Input
                    name="city"
                    placeholder="City *"
                    value={formData.city}
                    onChange={handleInputChange}
                    className={`border-gray-300 h-10 text-sm ${
                      formErrors.city ? "border-red-500" : ""
                    }`}
                    aria-describedby={
                      formErrors.city ? "city-error" : undefined
                    }
                    aria-invalid={!!formErrors.city}
                  />
                  {formErrors.city && (
                    <p id="city-error" className="text-red-500 text-xs mt-1">
                      {formErrors.city}
                    </p>
                  )}
                </div>
                <div>
                  <Input
                    name="state"
                    placeholder="State *"
                    value={formData.state}
                    onChange={handleInputChange}
                    className={`border-gray-300 h-10 text-sm ${
                      formErrors.state ? "border-red-500" : ""
                    }`}
                    aria-describedby={
                      formErrors.state ? "state-error" : undefined
                    }
                    aria-invalid={!!formErrors.state}
                  />
                  {formErrors.state && (
                    <p id="state-error" className="text-red-500 text-xs mt-1">
                      {formErrors.state}
                    </p>
                  )}
                </div>
                <div>
                  <Input
                    name="postalCode"
                    placeholder="ZIP / Postal Code *"
                    value={formData.postalCode}
                    onChange={handleInputChange}
                    className={`border-gray-300 h-10 text-sm ${
                      formErrors.postalCode ? "border-red-500" : ""
                    }`}
                    aria-describedby={
                      formErrors.postalCode ? "postalCode-error" : undefined
                    }
                    aria-invalid={!!formErrors.postalCode}
                  />
                  {formErrors.postalCode && (
                    <p
                      id="postalCode-error"
                      className="text-red-500 text-xs mt-1"
                    >
                      {formErrors.postalCode}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <Label
                  htmlFor="country"
                  className="text-sm font-medium text-gray-700 mb-2 block"
                >
                  Country *
                  <span className="text-blue-600 ml-2">
                    Select country to auto-update phone code
                  </span>
                </Label>
                <select
                  id="country"
                  name="country"
                  value={formData.country}
                  onChange={handleCountryChange}
                  className={`w-full border border-gray-300 bg-white px-3 py-2 text-sm h-10 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    formErrors.country ? "border-red-500" : ""
                  }`}
                  aria-describedby={
                    formErrors.country ? "country-error" : undefined
                  }
                  aria-invalid={!!formErrors.country}
                >
                  <option value="">Select Country *</option>
                  {COUNTRIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.name} ({c.dialCode})
                    </option>
                  ))}
                </select>
                {formErrors.country && (
                  <p id="country-error" className="text-red-500 text-xs mt-1">
                    {formErrors.country}
                  </p>
                )}
                <p className="text-xs text-green-600 mt-1">
                  ✅ Phone code will automatically change to match selected
                  country
                </p>
              </div>
            </section>

            {/* Payment Method */}
            <section className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-3">
                <div
                  className="bg-purple-100 p-2 rounded-full"
                  aria-hidden="true"
                >
                  <CreditCard className="w-4 h-4 text-purple-600" />
                </div>
                <span>Payment Method</span>
              </h2>
              <div
                className="space-y-3"
                role="radiogroup"
                aria-label="Select payment method"
              >
                {PAYMENT_METHODS.map((method) => (
                  <PaymentMethodCard
                    key={method.id}
                    method={method}
                    selected={selectedPayment === method.id}
                    onSelect={setSelectedPayment}
                  />
                ))}
              </div>
            </section>

            {/* Order Summary & Submit */}
            <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-blue-600" aria-hidden="true" />
                  <span className="text-sm font-medium text-gray-700">
                    Order Total
                  </span>
                </div>
                <span className="text-lg font-bold text-gray-900">
                  ₹{cartTotal}
                </span>
              </div>

              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={loading}
                aria-busy={loading}
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div
                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"
                      aria-hidden="true"
                    />
                    Processing Your Order...
                  </div>
                ) : (
                  `Place Order - ₹${cartTotal}`
                )}
              </Button>

              <p className="text-xs text-gray-600 text-center mt-3">
                By completing your purchase, you agree to our Terms of Service
                and Privacy Policy
              </p>
            </div>

            {/* Security Badges */}
            <div className="flex flex-wrap justify-center gap-6 text-xs text-gray-600 pt-4 border-t border-gray-200">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-green-600" aria-hidden="true" />
                <span>SSL Secure</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-blue-600" aria-hidden="true" />
                <span>Safe Payments</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-purple-600" aria-hidden="true" />
                <span>Worldwide Shipping</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-orange-600" aria-hidden="true" />
                <span>Fast Delivery</span>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
