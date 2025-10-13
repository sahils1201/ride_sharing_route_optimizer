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

const PartnerDealerAcademies = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const benefits = [
    {
      icon: <Shield className="w-6 h-6 text-gray-700" />,
      title: "Consistent Brand & Product Knowledge Across Networks",
      description: "Lisa ensures every dealer, distributor, and reseller is trained on your latest offerings, messaging, and compliance requirements — maintaining brand consistency worldwide.",
      result: "Unified brand experience across all partner touchpoints."
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-gray-700" />,
      title: "Accelerate Partner Readiness & Time-to-Revenue",
      description: "Deliver structured onboarding programs that guide new partners from registration to certification in record time.",
      result: "AI-driven paths adapt to each partner's role, region, and sales goals."
    },
    {
      icon: <Target className="w-6 h-6 text-gray-700" />,
      title: "Personalized Learning for Every Partner Type",
      description: "Whether it's sales, technical, or service partners — Lisa tailors learning paths to their goals.",
      result: "Partners get recommendations, nudges, and localized content that keeps them aligned and productive."
    },
    {
      icon: <Award className="w-6 h-6 text-gray-700" />,
      title: "Strengthen Engagement Through Gamification & Rewards",
      description: "Leaderboards, badges, and performance-based certifications motivate partners to complete learning faster and stay engaged.",
      result: "Recognition tools help you celebrate top performers and nurture loyalty."
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-gray-700" />,
      title: "Real-Time Performance Insights",
      description: "Track certification rates, sales enablement metrics, and product adoption through dynamic dashboards.",
      result: "Lisa connects learning data with CRM insights to show which training drives the most business impact."
    },
    {
      icon: <Globe className="w-6 h-6 text-gray-700" />,
      title: "Scale Seamlessly Across Regions & Languages",
      description: "Lisa supports global academies with multi-language capabilities, regional customization, and integrations with your partner portals — ensuring a unified yet localized experience.",
      result: "Consistent partner experience across all markets and languages."
    }
  ];

  const features = [
    {
      icon: <Users className="w-6 h-6 text-gray-700" />,
      title: "Partner-Specific Dashboards",
      description: "Tailored portals for partners, admins, and managers with distinct KPIs."
    },
    {
      icon: <Brain className="w-6 h-6 text-gray-700" />,
      title: "AI-Driven Personalization",
      description: "Adaptive content recommendations for different partner roles and regions."
    },
    {
      icon: <Award className="w-6 h-6 text-gray-700" />,
      title: "Certifications & Badging",
      description: "Automate certification paths, renewals, and skill validation."
    },
    {
      icon: <Network className="w-6 h-6 text-gray-700" />,
      title: "CRM Integration",
      description: "Sync with Salesforce, HubSpot, or Dynamics to correlate training with deal performance."
    },
    {
      icon: <Globe className="w-6 h-6 text-gray-700" />,
      title: "Localization & Multi-language Support",
      description: "Translate and adapt content across markets effortlessly."
    },
    {
      icon: <Star className="w-6 h-6 text-gray-700" />,
      title: "Gamified Learning",
      description: "Use leaderboards, points, and tier systems to keep motivation high."
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-gray-700" />,
      title: "Analytics & ROI Tracking",
      description: "Measure completion, engagement, and sales correlation through unified dashboards."
    },
    {
      icon: <Database className="w-6 h-6 text-gray-700" />,
      title: "Content Distribution Hub",
      description: "Manage and deploy new product modules or compliance updates instantly across your network."
    }
  ];

  const faqs = [
    {
      question: "Can Lisa support multiple partner tiers and regions?",
      answer: "Yes. Lisa allows you to segment learning by region, partner type, or tier — ensuring each group gets the right content and certifications."
    },
    {
      question: "How does Lisa integrate with CRM tools?",
      answer: "Lisa connects seamlessly with Salesforce, HubSpot, and Microsoft Dynamics to link learning progress with sales outcomes."
    },
    {
      question: "Can we brand the Partner Academy with our own identity?",
      answer: "Absolutely. The platform can be white-labeled with your logo, colors, and branding for a fully native experience."
    },
    {
      question: "How are certifications managed?",
      answer: "Lisa automates certification issuance, renewals, and reminders, helping ensure compliance and ongoing partner readiness."
    },
    {
      question: "Can partners access learning on mobile devices?",
      answer: "Yes. Lisa offers full mobile access with native apps for learning anytime, anywhere — even offline."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Lisa Partner & Dealer Academies - Empower Partners. Strengthen Channels. Drive Growth.</title>
        <meta name="description" content="Build powerful, scalable Partner & Dealer Academies that align knowledge, boost performance, and accelerate revenue across global networks." />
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
                      <Network className="w-4 h-4 mr-2" />
                      Partner Enablement
                    </Badge>
                    <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                      Empower Partners. Strengthen Channels. Drive Growth.
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                      Lisa helps you build powerful, scalable Partner & Dealer Academies that align knowledge, boost performance, and accelerate revenue.
                    </p>
                    <div className="mb-8">
                      <ul className="space-y-4 text-gray-700">
                        <li className="flex items-start">
                          <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-lg">Deliver consistent training across global networks</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-lg">Boost partner engagement with personalized learning</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-lg">Track readiness and sales impact with real-time analytics</span>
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
                        <Network className="w-32 h-32 text-purple-300 mx-auto mb-4" />
                        <p className="text-gray-400 text-lg">Partner Academy</p>
                      </div>
                    </div>
                    {/* Floating Elements */}
                    <div className="absolute -top-4 -right-4 w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center">
                      <Award className="w-8 h-8 text-purple-600" />
                    </div>
                    <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-green-600" />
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
                How Lisa Transforms Partner Enablement
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                From partner onboarding to revenue acceleration, Lisa guides every step of the partner journey.
              </p>
            </div>
            
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-3 gap-8">
                {/* Step 1 */}
                <Reveal>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Users className="w-8 h-8 text-gray-700" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">1. Partner Onboarding</h3>
                    <p className="text-gray-600">Structured programs guide new partners from registration to certification with AI-driven personalization.</p>
                  </div>
                </Reveal>
                
                {/* Step 2 */}
                <Reveal>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Target className="w-8 h-8 text-gray-700" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">2. Continuous Enablement</h3>
                    <p className="text-gray-600">Personalized learning paths, gamification, and real-time insights keep partners engaged and productive.</p>
                  </div>
                </Reveal>
                
                {/* Step 3 */}
                <Reveal>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <TrendingUp className="w-8 h-8 text-gray-700" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">3. Revenue Growth</h3>
                    <p className="text-gray-600">Track performance, measure ROI, and accelerate sales through data-driven partner development.</p>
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
                Why Choose Lisa for Partner & Dealer Enablement?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Transform your partner network with intelligent training, engagement, and performance analytics.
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
                Key Features for Partner & Dealer Academies
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Everything you need to build, manage, and scale powerful partner enablement programs.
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
                    <p className="text-gray-400 text-lg">Partner Dashboard</p>
                    <p className="text-gray-300 text-sm">Real-time performance tracking</p>
                  </div>
                </div>
                {/* Floating Stats */}
                <div className="absolute -top-6 -left-6 bg-white rounded-lg shadow-lg p-4 border border-gray-200">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-semibold text-gray-900">+95% Partners</span>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 bg-white rounded-lg shadow-lg p-4 border border-gray-200">
                  <div className="flex items-center gap-2">
                    <Network className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-semibold text-gray-900">Global Scale</span>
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
                See the impact of intelligent partner enablement on your channel performance.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <Reveal>
                <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-gray-700" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">80%</h3>
                  <p className="text-gray-600">Faster Partner Onboarding</p>
                </div>
              </Reveal>
              
              <Reveal>
                <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-gray-700" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">90%</h3>
                  <p className="text-gray-600">Partner Engagement</p>
                </div>
              </Reveal>
              
              <Reveal>
                <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="w-8 h-8 text-gray-700" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">75%</h3>
                  <p className="text-gray-600">Revenue Growth</p>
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
                Everything you need to know about Lisa's intelligent partner and dealer academy platform.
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

export default PartnerDealerAcademies;