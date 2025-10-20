"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";

const COUNTRIES = [
  { code: "US", name: "United States", phoneCode: "+1", flag: "🇺🇸" },
  { code: "GB", name: "United Kingdom", phoneCode: "+44", flag: "🇬🇧" },
  { code: "IN", name: "India", phoneCode: "+91", flag: "🇮🇳" },
  { code: "CA", name: "Canada", phoneCode: "+1", flag: "🇨🇦" },
  { code: "AU", name: "Australia", phoneCode: "+61", flag: "🇦🇺" },
  { code: "DE", name: "Germany", phoneCode: "+49", flag: "🇩🇪" },
  { code: "FR", name: "France", phoneCode: "+33", flag: "🇫🇷" },
  { code: "JP", name: "Japan", phoneCode: "+81", flag: "🇯🇵" },
  { code: "SG", name: "Singapore", phoneCode: "+65", flag: "🇸🇬" },
  { code: "AE", name: "UAE", phoneCode: "+971", flag: "🇦🇪" },
];

export function PhoneNumberInput({ value, onChange, onValidation }) {
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[2]); // Default: India
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isValid, setIsValid] = useState(false);

  const validatePhoneNumber = (country, number) => {
    if (!number) return false;
    const cleanNumber = number.replace(/\D/g, "");
    const minLength = getMinLength(country.code);
    const maxLength = getMaxLength(country.code);
    return cleanNumber.length >= minLength && cleanNumber.length <= maxLength;
  };

  const getMinLength = (countryCode) => {
    const lengths = {
      US: 10,
      GB: 10,
      IN: 10,
      CA: 10,
      AU: 9,
      DE: 10,
      FR: 9,
      JP: 10,
      SG: 8,
      AE: 9,
    };
    return lengths[countryCode] || 8;
  };

  const getMaxLength = (countryCode) => {
    const lengths = {
      US: 11,
      GB: 11,
      IN: 12,
      CA: 11,
      AU: 12,
      DE: 13,
      FR: 12,
      JP: 11,
      SG: 10,
      AE: 12,
    };
    return lengths[countryCode] || 15;
  };

  const handleCountryChange = (countryCode) => {
    const country = COUNTRIES.find((c) => c.code === countryCode);
    if (country) {
      setSelectedCountry(country);
      const isValidNumber = validatePhoneNumber(country, phoneNumber);
      setIsValid(isValidNumber);
      onValidation?.(isValidNumber);
      onChange?.(`${country.phoneCode}${phoneNumber}`);
    }
  };

  const handlePhoneChange = (number) => {
    const cleanNumber = number.replace(/\D/g, "");
    setPhoneNumber(cleanNumber);
    const isValidNumber = validatePhoneNumber(selectedCountry, cleanNumber);
    setIsValid(isValidNumber);
    onValidation?.(isValidNumber);
    onChange?.(`${selectedCountry.phoneCode}${cleanNumber}`);
  };

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <div className="relative w-32">
          <select
            value={selectedCountry.code}
            onChange={(e) => handleCountryChange(e.target.value)}
            className="w-full border border-gray-300 bg-white px-3 py-2 text-sm rounded-md"
          >
            {COUNTRIES.map((country) => (
              <option key={country.code} value={country.code}>
                {country.flag} {country.phoneCode}
              </option>
            ))}
          </select>
        </div>

        <Input
          type="tel"
          value={phoneNumber}
          onChange={(e) => handlePhoneChange(e.target.value)}
          placeholder="Phone number"
          className={`flex-1 ${
            !isValid && phoneNumber ? "border-red-500" : "border-gray-300"
          }`}
        />
      </div>

      {!isValid && phoneNumber && (
        <p className="text-red-500 text-xs">
          Please enter a valid phone number for {selectedCountry.name}
        </p>
      )}

      {isValid && phoneNumber && (
        <p className="text-green-600 text-xs">
          ✓ Valid: {selectedCountry.phoneCode}
          {phoneNumber}
        </p>
      )}
    </div>
  );
}
