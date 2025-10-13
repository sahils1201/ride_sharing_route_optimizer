import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, User, Mail, Phone, Building, Users, Briefcase } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import StickyTopBar from "@/components/StickyTopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const BookDemo = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    countryCode: "",
    phoneNumber: "",
    email: "",
    designation: "",
    organizationSize: "",
    organizationType: "",
    time: new Date().toISOString()
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Prepare data for Google Sheets API
      const values = [
        [
          new Date().toISOString(), // Time
          formData.firstName,       // First Name
          formData.lastName,        // Last Name
          formData.countryCode,     // Country Code
          formData.phoneNumber,     // Phone Number
          formData.email,           // Email
          formData.designation,     // Designation
          formData.organizationSize, // Organization Size
          formData.organizationType  // Organization Type
        ]
      ];

      // Log the data being sent
      console.log('=== FORM SUBMISSION DEBUG ===');
      console.log('Values being sent:', values);
      console.log('Form data object:', formData);

      // Google Sheets API configuration
      const SPREADSHEET_ID = import.meta.env.VITE_GOOGLE_SHEETS_ID;
      const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;
      const RANGE = 'Sheet1!A:I'; // Adjust range as needed

      // Debug environment variables
      console.log('Spreadsheet ID:', SPREADSHEET_ID);
      console.log('API Key exists:', !!API_KEY);
      console.log('API Key length:', API_KEY ? API_KEY.length : 0);

      // Check if API key is available
      if (!API_KEY) {
        console.error('Google API Key not found in environment variables');
        setSubmitStatus('error');
        return;
      }

      // Submit to Google Sheets using the API
      const response = await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values/${RANGE}:append?valueInputOption=RAW&key=${API_KEY}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            values: values
          })
        }
      );

      console.log('Response status:', response.status);
      console.log('Response ok:', response.ok);

      if (response.ok) {
        const result = await response.json();
        console.log('Success:', result);
        console.log('Form submitted successfully');
        console.log('=== END FORM SUBMISSION DEBUG ===');
        
        setSubmitStatus('success');
        
        // Reset form
        setFormData({
          firstName: "",
          lastName: "",
          countryCode: "",
          phoneNumber: "",
          email: "",
          designation: "",
          organizationSize: "",
          organizationType: "",
          time: new Date().toISOString()
        });
      } else {
        const error = await response.text();
        console.error('Error response:', error);
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const countryCodes = [
    { code: "+1", country: "US/Canada" },
    { code: "+91", country: "India" },
    { code: "+44", country: "UK" },
    { code: "+61", country: "Australia" },
    { code: "+49", country: "Germany" },
    { code: "+33", country: "France" },
    { code: "+81", country: "Japan" },
    { code: "+86", country: "China" },
    { code: "+55", country: "Brazil" },
    { code: "+971", country: "UAE" }
  ];

  const organizationSizes = [
    "1-10 employees",
    "11-50 employees", 
    "51-200 employees",
    "201-500 employees",
    "501-1000 employees",
    "1001-5000 employees",
    "5000+ employees"
  ];

  const organizationTypes = [
    "Technology",
    "Healthcare",
    "Finance",
    "Manufacturing",
    "Retail",
    "Education",
    "Government",
    "Non-profit",
    "Consulting",
    "Other"
  ];

  return (
    <>
      <Helmet>
        <title>Book a Demo - LISA AI</title>
        <meta name="description" content="Schedule a personalized demo of LISA AI's AI-powered learning platform. See how we can transform your corporate learning." />
      </Helmet>
      
      <StickyTopBar />
      <Navbar />
      
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
        <div className="container mx-auto px-4 py-8 sm:py-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            {/* Header */}
            <div className="text-center mb-8 sm:mb-12">
              <motion.h1 
                className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Book a <span className="text-purple-600">Demo</span>
              </motion.h1>
              <motion.p 
                className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                See LISA AI in action. Get a personalized demo tailored to your organization's learning needs.
              </motion.p>
            </div>

            {/* Form Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6 sm:p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Personal Information */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          <User className="w-4 h-4 inline mr-2" />
                          First Name *
                        </label>
                        <Input
                          type="text"
                          value={formData.firstName}
                          onChange={(e) => handleInputChange('firstName', e.target.value)}
                          placeholder="Enter your first name"
                          required
                          className="h-12 border-gray-300 focus:border-purple-500 focus:ring-purple-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          <User className="w-4 h-4 inline mr-2" />
                          Last Name *
                        </label>
                        <Input
                          type="text"
                          value={formData.lastName}
                          onChange={(e) => handleInputChange('lastName', e.target.value)}
                          placeholder="Enter your last name"
                          required
                          className="h-12 border-gray-300 focus:border-purple-500 focus:ring-purple-500"
                        />
                      </div>
                    </div>

                    {/* Contact Information */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          <Phone className="w-4 h-4 inline mr-2" />
                          Country Code *
                        </label>
                        <Select value={formData.countryCode} onValueChange={(value) => handleInputChange('countryCode', value)}>
                          <SelectTrigger className="h-12 border-gray-300 focus:border-purple-500 focus:ring-purple-500">
                            <SelectValue placeholder="Select country code" />
                          </SelectTrigger>
                          <SelectContent>
                            {countryCodes.map((country) => (
                              <SelectItem key={country.code} value={country.code}>
                                {country.code} - {country.country}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="sm:col-span-2">
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          <Phone className="w-4 h-4 inline mr-2" />
                          Phone Number *
                        </label>
                        <Input
                          type="tel"
                          value={formData.phoneNumber}
                          onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                          placeholder="Enter your phone number"
                          required
                          className="h-12 border-gray-300 focus:border-purple-500 focus:ring-purple-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <Mail className="w-4 h-4 inline mr-2" />
                        Email Address *
                      </label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="Enter your email address"
                        required
                        className="h-12 border-gray-300 focus:border-purple-500 focus:ring-purple-500"
                      />
                    </div>

                    {/* Professional Information */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <Briefcase className="w-4 h-4 inline mr-2" />
                        Designation *
                      </label>
                      <Input
                        type="text"
                        value={formData.designation}
                        onChange={(e) => handleInputChange('designation', e.target.value)}
                        placeholder="e.g., HR Manager, L&D Director, CEO"
                        required
                        className="h-12 border-gray-300 focus:border-purple-500 focus:ring-purple-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          <Users className="w-4 h-4 inline mr-2" />
                          Organization Size *
                        </label>
                        <Select value={formData.organizationSize} onValueChange={(value) => handleInputChange('organizationSize', value)}>
                          <SelectTrigger className="h-12 border-gray-300 focus:border-purple-500 focus:ring-purple-500">
                            <SelectValue placeholder="Select organization size" />
                          </SelectTrigger>
                          <SelectContent>
                            {organizationSizes.map((size) => (
                              <SelectItem key={size} value={size}>
                                {size}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          <Building className="w-4 h-4 inline mr-2" />
                          Organization Type *
                        </label>
                        <Select value={formData.organizationType} onValueChange={(value) => handleInputChange('organizationType', value)}>
                          <SelectTrigger className="h-12 border-gray-300 focus:border-purple-500 focus:ring-purple-500">
                            <SelectValue placeholder="Select organization type" />
                          </SelectTrigger>
                          <SelectContent>
                            {organizationTypes.map((type) => (
                              <SelectItem key={type} value={type}>
                                {type}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-6">
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full h-14 bg-black hover:bg-gray-800 text-white font-semibold text-lg rounded-full transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl"
                      >
                        {isSubmitting ? (
                          <div className="flex items-center justify-center">
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                            Submitting...
                          </div>
                        ) : (
                          "Schedule My Demo"
                        )}
                      </Button>
                    </div>

                    {/* Status Messages */}
                    {submitStatus === 'success' && (
                      <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                        <p className="text-green-800 font-medium">
                          ✅ Thank you! Your demo request has been submitted successfully. We'll contact you soon.
                        </p>
                      </div>
                    )}

                    {submitStatus === 'error' && (
                      <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-red-800 font-medium">
                          ❌ There was an error submitting your request. Please try again or contact us directly.
                        </p>
                      </div>
                    )}
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Additional Information */}
            <motion.div
              className="mt-8 sm:mt-12 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-purple-100">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                  What to Expect in Your Demo
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm sm:text-base text-gray-600">
                  <div className="flex items-center">
                    <Clock className="w-5 h-5 text-purple-600 mr-2" />
                    <span>30-minute personalized session</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-5 h-5 text-purple-600 mr-2" />
                    <span>Live platform walkthrough</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="w-5 h-5 text-purple-600 mr-2" />
                    <span>Q&A with our experts</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      <Footer />
    </>
  );
};

export default BookDemo;