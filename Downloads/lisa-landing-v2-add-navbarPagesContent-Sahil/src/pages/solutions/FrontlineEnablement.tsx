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

const FrontlineEnablement = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const benefits = [
    {
      icon: <Smartphone className="w-6 h-6 text-gray-700" />,
      title: "Learn in the Flow of Work",
      description: "Lisa delivers contextual, mobile-first learning that fits seamlessly into a frontline employee's daily workflow.",
      result: "No classroom downtime—just quick, actionable insights when and where they're needed."
    },
    {
      icon: <Globe className="w-6 h-6 text-gray-700" />,
      title: "Drive Consistency Across Locations",
      description: "Whether you're managing 50 or 5,000 team members, Lisa ensures everyone learns the same standards and processes.",
      result: "Training is localized automatically for region, role, and language—keeping quality uniform at scale."
    },
    {
      icon: <Zap className="w-6 h-6 text-gray-700" />,
      title: "Boost Productivity with Just-in-Time Learning",
      description: "AI nudges and quick learning cards help workers solve problems instantly—right on the floor, in the store, or on the field.",
      result: "Fewer errors, faster responses, and more confident employees."
    },
    {
      icon: <Heart className="w-6 h-6 text-gray-700" />,
      title: "Engage and Retain Your Workforce",
      description: "Frontline staff often face burnout or disengagement. Lisa combats that with gamification, leaderboards, and peer recognition—keeping morale high and turnover low.",
      result: "Higher morale and lower turnover through engaging learning experiences."
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-gray-700" />,
      title: "Empower Managers with Real-Time Insights",
      description: "Supervisors can track performance, compliance, and engagement in one dashboard.",
      result: "They can instantly identify who needs support—and deliver tailored training in seconds."
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-gray-700" />,
      title: "Build a Culture of Continuous Improvement",
      description: "With microlearning, instant feedback, and AI-powered recommendations, Lisa transforms every moment into a learning opportunity.",
      result: "Your teams don't just perform—they keep getting better every day."
    }
  ];

  const features = [
    {
      icon: <Smartphone className="w-6 h-6 text-gray-700" />,
      title: "Mobile-First Learning",
      description: "Optimized for quick, on-the-go learning across all devices."
    },
    {
      icon: <Brain className="w-6 h-6 text-gray-700" />,
      title: "AI-Powered Nudges",
      description: "Smart prompts delivered in Slack, Teams, or mobile apps."
    },
    {
      icon: <Target className="w-6 h-6 text-gray-700" />,
      title: "Role-Based Content Delivery",
      description: "Auto-assigns relevant training for each role or department."
    },
    {
      icon: <WifiOff className="w-6 h-6 text-gray-700" />,
      title: "Offline Access",
      description: "Download modules for learning without connectivity."
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-gray-700" />,
      title: "Performance Analytics",
      description: "Real-time dashboards for engagement and readiness tracking."
    },
    {
      icon: <Bell className="w-6 h-6 text-gray-700" />,
      title: "Microlearning Cards",
      description: "Bite-sized lessons for rapid skill reinforcement."
    },
    {
      icon: <Award className="w-6 h-6 text-gray-700" />,
      title: "Gamification & Rewards",
      description: "Points, badges, and leaderboards to motivate teams."
    },
    {
      icon: <Network className="w-6 h-6 text-gray-700" />,
      title: "Seamless Integrations",
      description: "Connects easily with HRMS, CRM, and workforce tools."
    }
  ];

  const faqs = [
    {
      question: "How does Lisa improve frontline productivity?",
      answer: "By delivering microlearning and AI nudges directly in the workflow, Lisa ensures employees learn and apply instantly—boosting performance without disrupting work."
    },
    {
      question: "Can Lisa handle multi-location or multilingual teams?",
      answer: "Yes. Lisa supports global rollouts with automated localization and role-based assignments."
    },
    {
      question: "Is training accessible on mobile devices?",
      answer: "Absolutely. Lisa is fully mobile-first and optimized for iOS, Android, and web."
    },
    {
      question: "What kind of analytics do managers get?",
      answer: "Real-time dashboards show learning progress, engagement rates, and performance impact for every team."
    },
    {
      question: "Can Lisa integrate with our HRMS or scheduling systems?",
      answer: "Yes. Lisa connects seamlessly with leading HRMS, CRM, and workforce management platforms."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Lisa Frontline Enablement - Empower Your Frontline Teams to Perform, Engage, and Deliver</title>
        <meta name="description" content="Equip frontline workforces with AI-powered, mobile-first learning that drives real-time performance and engagement." />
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
                      <Smartphone className="w-4 h-4 mr-2" />
                      Mobile-First Learning
                    </Badge>
                    <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                      Empower Your Frontline Teams to Perform, Engage, and Deliver—Anywhere
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                      Lisa equips frontline workforces with AI-powered, mobile-first learning that drives real-time performance.
                    </p>
                    <div className="mb-8">
                      <ul className="space-y-4 text-gray-700">
                        <li className="flex items-start">
                          <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-lg">Role-based microlearning on any device</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-lg">AI-driven nudges for in-the-moment support</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-lg">Real-time analytics for performance visibility</span>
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
                        <Smartphone className="w-32 h-32 text-purple-300 mx-auto mb-4" />
                        <p className="text-gray-400 text-lg">Frontline Dashboard</p>
                      </div>
                    </div>
                    {/* Floating Elements */}
                    <div className="absolute -top-4 -right-4 w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center">
                      <Bell className="w-8 h-8 text-purple-600" />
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
                How Lisa Transforms Frontline Enablement
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                From mobile learning to performance excellence, Lisa guides every step of the frontline journey.
              </p>
            </div>
            
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-3 gap-8">
                {/* Step 1 */}
                <Reveal>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Smartphone className="w-8 h-8 text-gray-700" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">1. Mobile Learning</h3>
                    <p className="text-gray-600">Frontline teams access role-based microlearning on any device, anywhere.</p>
                  </div>
                </Reveal>
                
                {/* Step 2 */}
                <Reveal>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Bell className="w-8 h-8 text-gray-700" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">2. AI-Powered Support</h3>
                    <p className="text-gray-600">Smart nudges and just-in-time learning deliver instant support when needed.</p>
                  </div>
                </Reveal>
                
                {/* Step 3 */}
                <Reveal>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Award className="w-8 h-8 text-gray-700" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">3. Peak Performance</h3>
                    <p className="text-gray-600">Teams deliver consistent, high-quality performance with real-time insights.</p>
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
                Why Choose Lisa for Frontline Enablement?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Transform your frontline workforce with intelligent, mobile-first learning and real-time performance insights.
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
                Key Features for Frontline Enablement
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Everything you need to empower your frontline teams with mobile-first learning and real-time performance insights.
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
                    <p className="text-gray-400 text-lg">Frontline Dashboard</p>
                    <p className="text-gray-300 text-sm">Real-time performance tracking</p>
                  </div>
                </div>
                {/* Floating Stats */}
                <div className="absolute -top-6 -left-6 bg-white rounded-lg shadow-lg p-4 border border-gray-200">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-semibold text-gray-900">+95% Mobile</span>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 bg-white rounded-lg shadow-lg p-4 border border-gray-200">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-semibold text-gray-900">Always On</span>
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
                See the impact of intelligent frontline enablement on your organization.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <Reveal>
                <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-gray-700" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">90%</h3>
                  <p className="text-gray-600">Faster Onboarding</p>
                </div>
              </Reveal>
              
              <Reveal>
                <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-gray-700" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">88%</h3>
                  <p className="text-gray-600">Employee Retention</p>
                </div>
              </Reveal>
              
              <Reveal>
                <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="w-8 h-8 text-gray-700" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">75%</h3>
                  <p className="text-gray-600">Performance Improvement</p>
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
                Everything you need to know about Lisa's intelligent frontline enablement platform.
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

export default FrontlineEnablement;