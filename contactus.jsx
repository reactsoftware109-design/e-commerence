"use client";
import {
  FaEnvelope,
  FaPhone,
  FaArrowRight,
  FaMapMarkerAlt,
  FaCheckCircle,
} from "react-icons/fa";
import { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prevData) => ({
      ...prevData,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // In a real application, you would send the data to your backend here
    // try {
    //   const response = await fetch('/api/contact', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(formData)
    //   });
    //
    //   if (response.ok) {
    //     setIsSubmitted(true);
    //   }
    // } catch (error) {
    //   console.error('Error submitting form:', error);
    // } finally {
    //   setIsSubmitting(false);
    // }

    // For demo purposes
    setIsSubmitted(true);
    setIsSubmitting(false);

    // Reset form after successful submission
    setTimeout(() => {
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        subject: "",
        message: "",
      });
      setIsSubmitted(false);
    }, 5000);
  };

  return (
    <section className="bg-gradient-to-br from-gray-50 to-white py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
              <h3 className="text-2xl font-bold mb-8 text-gray-900">
                Get in Touch
              </h3>

              <div className="space-y-8">
                {/* Email Information */}
                <div className="flex items-start gap-4 group cursor-pointer">
                  <div className="bg-green-600 group-hover:bg-green-700 p-4 rounded-2xl transition-all duration-300 transform group-hover:scale-105 mt-1">
                    <FaEnvelope className="text-white text-xl" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 text-lg mb-2">
                      Email Us
                    </h4>
                    <div className="space-y-1">
                      <a
                        href="mailto:info@marchasport.com"
                        className="text-gray-700 hover:text-green-600 block transition duration-300 hover:translate-x-1"
                      >
                        info@marchasport.com
                      </a>
                      <a
                        href="mailto:support@marchasport.com"
                        className="text-gray-700 hover:text-green-600 block transition duration-300 hover:translate-x-1"
                      >
                        support@marchasport.com
                      </a>
                    </div>
                  </div>
                </div>

                {/* Phone Information */}
                <div className="flex items-start gap-4 group cursor-pointer">
                  <div className="bg-green-600 group-hover:bg-green-700 p-4 rounded-2xl transition-all duration-300 transform group-hover:scale-105 mt-1">
                    <FaPhone className="text-white text-xl" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 text-lg mb-2">
                      Call Us
                    </h4>
                    <div className="space-y-1">
                      <p className="text-gray-700 hover:text-green-600 transition duration-300 hover:translate-x-1">
                        Phone: 916-408-3493
                      </p>
                      <p className="text-gray-700 hover:text-green-600 transition duration-300 hover:translate-x-1">
                        Fax: 916-408-3493
                      </p>
                    </div>
                  </div>
                </div>

                {/* Address Information */}
                <div className="flex items-start gap-4 group cursor-pointer">
                  <div className="bg-green-600 group-hover:bg-green-700 p-4 rounded-2xl transition-all duration-300 transform group-hover:scale-105 mt-1">
                    <FaMapMarkerAlt className="text-white text-xl" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 text-lg mb-2">
                      Visit Us
                    </h4>
                    <div className="space-y-1">
                      <p className="text-gray-700 hover:text-green-600 transition duration-300 hover:translate-x-1">
                        123 Sports Avenue
                      </p>
                      <p className="text-gray-700 hover:text-green-600 transition duration-300 hover:translate-x-1">
                        Fitness City, FC 12345
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl shadow-lg p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Business Hours</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-green-500">
                  <span className="font-medium">Monday - Friday</span>
                  <span className="font-semibold">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-green-500">
                  <span className="font-medium">Saturday</span>
                  <span className="font-semibold">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">Sunday</span>
                  <span className="font-semibold">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-10 border border-gray-100">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-3">
                  Send us a Message
                </h3>
                <p className="text-gray-600 text-lg">
                  Fill out the form below and we'll get back to you within 24
                  hours
                </p>
              </div>

              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="flex justify-center mb-6">
                    <FaCheckCircle className="text-green-600 text-6xl" />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900 mb-4">
                    Message Sent Successfully!
                  </h4>
                  <p className="text-gray-600 text-lg max-w-md mx-auto">
                    Thank you for contacting MarchaSport. We've received your
                    message and will get back to you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="firstName"
                        className="block text-sm font-medium text-gray-700"
                      >
                        First Name *
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="Enter your first name"
                        required
                        className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-3 focus:ring-green-500 focus:border-green-500 transition duration-300 text-gray-900 placeholder-gray-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="lastName"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Last Name *
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Enter your last name"
                        required
                        className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-3 focus:ring-green-500 focus:border-green-500 transition duration-300 text-gray-900 placeholder-gray-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email address"
                      required
                      className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-3 focus:ring-green-500 focus:border-green-500 transition duration-300 text-gray-900 placeholder-gray-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="subject"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What is this regarding?"
                      required
                      className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-3 focus:ring-green-500 focus:border-green-500 transition duration-300 text-gray-900 placeholder-gray-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Your Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please describe your inquiry in detail..."
                      rows={6}
                      required
                      className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-3 focus:ring-green-500 focus:border-green-500 transition duration-300 resize-none text-gray-900 placeholder-gray-500"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 disabled:from-gray-400 disabled:to-gray-500 text-white py-5 px-8 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-[1.02] disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-6 w-6 border-2 border-white border-t-transparent"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message{" "}
                        <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Additional Info */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
                <div className="text-green-600 text-2xl font-bold mb-2">
                  24h
                </div>
                <p className="text-gray-700 font-medium">Response Time</p>
              </div>
              <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
                <div className="text-green-600 text-2xl font-bold mb-2">
                  100%
                </div>
                <p className="text-gray-700 font-medium">
                  Satisfaction Guaranteed
                </p>
              </div>
              <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
                <div className="text-green-600 text-2xl font-bold mb-2">
                  365
                </div>
                <p className="text-gray-700 font-medium">Days/Year Support</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
