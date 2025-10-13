import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import Navbar from '../../components/Navbar';
import StickyTopBar from '../../components/StickyTopBar';
import { Footer } from '../../components/Footer';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { CheckCircle, Users, Target, TrendingUp, Clock, Globe, BarChart3, ChevronDown, ChevronUp, Brain, Zap, Award, BookOpen, Smartphone, Monitor, ArrowRight, Play, Star, Shield, Lightbulb, Activity, User, MessageSquare, Calendar, FileText, Search, Filter, Download, Share2, Heart, ThumbsUp, Eye, Bookmark, Tag, Layers, Network, Database, Cpu, Cloud, Lock, Settings, Bell, Mail, Phone, Video, Mic, Camera, Headphones, Wifi, WifiOff, Signal, Battery, Volume2, VolumeX, Maximize, Minimize, RotateCcw, RotateCw, RefreshCw, RefreshCcw, Pause, SkipBack, SkipForward, FastForward, Rewind, Shuffle, Repeat, Repeat1, Edit, Upload, HelpCircle, Slack } from 'lucide-react';
import Reveal from '../../components/Reveal';

const ComplianceMadeSimple = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const benefits = [
    {
      icon: <Shield className="w-6 h-6 text-gray-700" />,
      title: "Zero Headaches, Full Compliance",
      description: "No more spreadsheets or reminders. Lisa automates every step — enrollment, reminders, certification renewals, and reporting — so you stay compliant without the chaos.",
      result: "Automated compliance management that eliminates manual tracking and reduces administrative burden."
    },
    {
      icon: <FileText className="w-6 h-6 text-gray-700" />,
      title: "Always Audit-Ready",
      description: "Instantly generate detailed compliance reports for audits, regulatory checks, or internal reviews.",
      result: "Lisa tracks completions, expiry dates, and exceptions in real time — giving you 100% visibility."
    },
    {
      icon: <Target className="w-6 h-6 text-gray-700" />,
      title: "Personalize Compliance by Role, Region, or Risk",
      description: "Deliver relevant compliance content automatically based on an employee's role, department, or geography.",
      result: "Lisa ensures every learner receives only what's required — and nothing they don't need."
    },
    {
      icon: <Bell className="w-6 h-6 text-gray-700" />,
      title: "Integrate Compliance into Daily Flow of Work",
      description: "Embed micro-compliance modules directly into your existing tools (like Teams, Slack, or your HRMS).",
      result: "Lisa meets employees where they already work, making compliance less of a task and more of a habit."
    },
    {
      icon: <Brain className="w-6 h-6 text-gray-700" />,
      title: "Intelligent Nudges that Boost Completion Rates",
      description: "AI-driven reminders and behavioral nudges increase completion rates up to 3x — without spam or pressure.",
      result: "Lisa learns when and how to prompt employees for maximum response."
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-gray-700" />,
      title: "Measure Risk, Not Just Training Completion",
      description: "Move beyond \"who finished what.\"",
      result: "Lisa's analytics show which departments or regions carry higher compliance risks — so you can intervene proactively."
    }
  ];

  const features = [
    {
      icon: <Settings className="w-6 h-6 text-gray-700" />,
      title: "Automated Enrollments & Renewals",
      description: "Assign, track, and auto-renew certifications based on job profiles or regulatory needs."
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-gray-700" />,
      title: "Real-Time Compliance Dashboards",
      description: "Monitor completion, overdue tasks, and risk exposure instantly."
    },
    {
      icon: <Brain className="w-6 h-6 text-gray-700" />,
      title: "AI-Powered Nudges & Notifications",
      description: "Personalized reminders that improve participation without micromanagement."
    },
    {
      icon: <Shield className="w-6 h-6 text-gray-700" />,
      title: "Digital Certificates & Audit Trails",
      description: "Secure, tamper-proof records with time-stamped logs for full audit defense."
    },
    {
      icon: <Target className="w-6 h-6 text-gray-700" />,
      title: "Role-Based Learning Paths",
      description: "Automatically curate and deliver relevant training for each role or region."
    },
    {
      icon: <Network className="w-6 h-6 text-gray-700" />,
      title: "Integrations with HR & LMS Systems",
      description: "Sync with SAP SuccessFactors, Workday, or ADP for seamless compliance workflows."
    },
    {
      icon: <Smartphone className="w-6 h-6 text-gray-700" />,
      title: "Mobile Access & Offline Learning",
      description: "Allow frontline and remote teams to complete compliance modules anywhere."
    },
    {
      icon: <Globe className="w-6 h-6 text-gray-700" />,
      title: "Localization & Multi-Language Support",
      description: "Adapt training for global teams effortlessly."
    }
  ];

  const faqs = [
    {
      question: "Can Lisa handle multiple compliance frameworks at once?",
      answer: "Yes. Lisa supports global, regional, and industry-specific frameworks simultaneously — from ISO and GDPR to HIPAA and OSHA."
    },
    {
      question: "Is it possible to automate reminders for expiring certifications?",
      answer: "Absolutely. Lisa automatically notifies employees and managers before certifications expire, reducing compliance gaps."
    },
    {
      question: "Can I customize the compliance courses or upload my own?",
      answer: "Yes. You can import your own content, or use Lisa's built-in templates for policies, codes of conduct, and more."
    },
    {
      question: "What kind of compliance reports can I generate?",
      answer: "You can generate department-wise, region-wise, and audit-specific reports — exportable in seconds."
    },
    {
      question: "How does Lisa ensure data security?",
      answer: "Lisa is built with enterprise-grade encryption, GDPR compliance, and detailed access controls to protect sensitive compliance data."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Lisa Compliance Made Simple - Simplify Compliance. Strengthen Trust. Stay Audit-Ready.</title>
        <meta name="description" content="Make compliance training effortless with automated certifications, real-time tracking, and audit-proof records across your entire workforce." />
      </Helmet>
      
      <StickyTopBar />
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section with Split Layout */}
        <section className="relative py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              <Reveal>
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                  {/* Left Side - Content */}
                  <div>
                    <Badge className="mb-6 bg-purple-100 text-purple-800 hover:bg-purple-100 inline-flex">
                      <Shield className="w-4 h-4 mr-2" />
                      Compliance Training
                    </Badge>
                    <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                      Simplify Compliance. Strengthen Trust. Stay Audit-Ready.
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                      Lisa makes compliance training effortless — automate certifications, track completion, and prove readiness across your entire workforce.
                    </p>
                    <div className="mb-8">
                      <ul className="space-y-4 text-gray-700">
                        <li className="flex items-start">
                          <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-lg">Automate compliance programs and renewals</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-lg">Eliminate manual tracking and reporting</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-lg">Gain real-time visibility and audit-proof records</span>
                        </li>
                      </ul>
                    </div>
                    <Button className="bg-black hover:bg-gray-800 text-white px-8 py-4 rounded-full text-lg font-medium transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl">
                      Book a Demo
                    </Button>
                  </div>
                  
                  {/* Right Side - Hero Image */}
                  <div className="relative">
                    <div className="w-full h-96 bg-white rounded-2xl shadow-2xl flex items-center justify-center border border-gray-200">
                      <div className="text-center">
                        <Shield className="w-32 h-32 text-purple-300 mx-auto mb-4" />
                        <p className="text-gray-400 text-lg">Compliance Dashboard</p>
                      </div>
                    </div>
                    {/* Floating Elements */}
                    <div className="absolute -top-4 -right-4 w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center">
                      <FileText className="w-8 h-8 text-purple-600" />
                    </div>
                    <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Process Flow Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                How Lisa Transforms Compliance Management
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                From automated enrollment to audit-ready reporting, Lisa streamlines every aspect of compliance.
              </p>
            </div>
            
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-3 gap-8">
                {/* Step 1 */}
                <Reveal>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Settings className="w-8 h-8 text-gray-700" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">1. Automated Setup</h3>
                    <p className="text-gray-600">Lisa automatically enrolls employees, assigns relevant training, and sets up renewal schedules based on roles and regulations.</p>
                  </div>
                </Reveal>
                
                {/* Step 2 */}
                <Reveal>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Bell className="w-8 h-8 text-gray-700" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">2. Smart Engagement</h3>
                    <p className="text-gray-600">AI-powered nudges and personalized reminders boost completion rates without overwhelming employees.</p>
                  </div>
                </Reveal>
                
                {/* Step 3 */}
                <Reveal>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <FileText className="w-8 h-8 text-gray-700" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">3. Audit-Ready Reports</h3>
                    <p className="text-gray-600">Generate comprehensive compliance reports instantly with detailed audit trails and real-time status tracking.</p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Why Choose Lisa for Compliance Training?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Transform your compliance management with intelligent automation and comprehensive tracking.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {benefits.map((benefit, index) => (
                <Reveal key={index}>
                  <Card className="h-full bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                    <CardContent className="p-8">
                      <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center mb-6">
                        {benefit.icon}
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-4">
                        {benefit.title}
                      </h3>
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {benefit.description}
                      </p>
                      <div className="text-sm font-medium text-green-600 bg-green-50 px-3 py-2 rounded-lg">
                        {benefit.result}
                      </div>
                    </CardContent>
                  </Card>
                </Reveal>
              ))}
            </div>
            
            <div className="text-center">
              <Button className="bg-black hover:bg-gray-800 text-white px-8 py-3 rounded-full text-lg font-medium transition-all duration-200 hover:scale-105 shadow-md hover:shadow-lg">
                Book a Demo
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section with Image Placeholders */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Key Features for Compliance Simplified
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Everything you need to automate, track, and report on compliance across your organization.
              </p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
              {/* Left - Features List */}
              <div className="grid md:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <Reveal key={index}>
                    <Card className="h-full bg-neutral-100 border-0 shadow-sm hover:shadow-md transition-shadow duration-200">
                      <CardContent className="p-6">
                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                          {feature.icon}
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          {feature.title}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {feature.description}
                        </p>
                      </CardContent>
                    </Card>
                  </Reveal>
                ))}
              </div>
              
              {/* Right - Feature Demo Image */}
              <div className="relative">
                <div className="w-full h-80 bg-white rounded-2xl shadow-xl flex items-center justify-center border border-gray-200">
                  <div className="text-center">
                    <Monitor className="w-24 h-24 text-blue-300 mx-auto mb-4" />
                    <p className="text-gray-400 text-lg">Compliance Dashboard</p>
                    <p className="text-gray-300 text-sm">Real-time compliance tracking</p>
                  </div>
                </div>
                {/* Floating Stats */}
                <div className="absolute -top-6 -left-6 bg-white rounded-lg shadow-lg p-4 border border-gray-200">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-semibold text-gray-900">100% Compliant</span>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 bg-white rounded-lg shadow-lg p-4 border border-gray-200">
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-semibold text-gray-900">Audit Ready</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <Button className="bg-black hover:bg-gray-800 text-white px-8 py-3 rounded-full text-lg font-medium transition-all duration-200 hover:scale-105 shadow-md hover:shadow-lg">
                Book a Demo
              </Button>
            </div>
          </div>
        </section>

        {/* Success Metrics Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Measurable Results
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                See the impact of intelligent compliance management on your organization.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <Reveal>
                <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-gray-700" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">95%</h3>
                  <p className="text-gray-600">Faster Compliance Setup</p>
                </div>
              </Reveal>
              
              <Reveal>
                <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-gray-700" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">98%</h3>
                  <p className="text-gray-600">Completion Rate</p>
                </div>
              </Reveal>
              
              <Reveal>
                <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="w-8 h-8 text-gray-700" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">90%</h3>
                  <p className="text-gray-600">Reduction in Admin Time</p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* FAQs Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Everything you need to know about Lisa's intelligent compliance management platform.
              </p>
            </div>
            
            <div className="max-w-4xl mx-auto">
              {faqs.map((faq, index) => (
                <Reveal key={index}>
                  <Card className="mb-4 bg-neutral-100 border-0 shadow-sm">
                    <CardContent className="p-0">
                      <button
                        onClick={() => toggleFAQ(index)}
                        className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                      >
                        <h3 className="text-lg font-semibold text-gray-900 pr-4">
                          {faq.question}
                        </h3>
                        {openFAQ === index ? (
                          <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                        )}
                      </button>
                      {openFAQ === index && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </CardContent>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default ComplianceMadeSimple;