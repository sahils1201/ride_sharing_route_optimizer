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

const PerformanceCoaching = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const benefits = [
    {
      icon: <Users className="w-6 h-6 text-gray-700" />,
      title: "Transform Managers into Effective Coaches",
      description: "Lisa provides managers with structured coaching guides, prompts, and AI support to help them deliver meaningful feedback and growth conversations.",
      result: "Managers coach confidently, employees grow consistently."
    },
    {
      icon: <MessageSquare className="w-6 h-6 text-gray-700" />,
      title: "Drive Continuous Performance Conversations",
      description: "Move beyond static annual reviews. Lisa enables ongoing, micro-feedback loops that make development a part of daily work life—not an end-of-year ritual.",
      result: "Continuous development becomes part of daily work culture."
    },
    {
      icon: <Target className="w-6 h-6 text-gray-700" />,
      title: "Personalized Growth Plans for Every Employee",
      description: "AI analyzes performance data and skill gaps to recommend tailored learning paths.",
      result: "Each employee gets a roadmap to improve, reskill, or move into new roles—fully aligned with business goals."
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-gray-700" />,
      title: "Data-Driven Coaching Insights",
      description: "Managers and HR teams gain real-time visibility into feedback frequency, sentiment, and development outcomes.",
      result: "This helps identify top performers, coach lagging teams, and scale best practices."
    },
    {
      icon: <Heart className="w-6 h-6 text-gray-700" />,
      title: "Strengthen Engagement and Retention",
      description: "When employees feel coached—not managed—they stay longer and perform better.",
      result: "Lisa builds trust through transparent progress tracking and actionable feedback cycles."
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-gray-700" />,
      title: "Link Coaching to Business Results",
      description: "With integrated analytics, Lisa connects coaching activities to KPIs like performance improvement, goal completion, and productivity.",
      result: "Finally, you can measure the ROI of your coaching programs."
    }
  ];

  const features = [
    {
      icon: <Brain className="w-6 h-6 text-gray-700" />,
      title: "AI Coaching Assistant",
      description: "Suggests questions, insights, and feedback phrasing for effective coaching sessions."
    },
    {
      icon: <MessageSquare className="w-6 h-6 text-gray-700" />,
      title: "Real-Time Feedback",
      description: "Enables continuous, two-way communication between managers and employees."
    },
    {
      icon: <Target className="w-6 h-6 text-gray-700" />,
      title: "Goal & OKR Tracking",
      description: "Aligns performance objectives with learning and coaching outcomes."
    },
    {
      icon: <BookOpen className="w-6 h-6 text-gray-700" />,
      title: "Skill & Competency Mapping",
      description: "Identifies development areas and links them with targeted learning paths."
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-gray-700" />,
      title: "1:1 Coaching Dashboards",
      description: "Tracks progress, conversation history, and coaching effectiveness over time."
    },
    {
      icon: <Bell className="w-6 h-6 text-gray-700" />,
      title: "Automated Nudges",
      description: "Reminds managers to check in, give feedback, or follow up on goals."
    },
    {
      icon: <Activity className="w-6 h-6 text-gray-700" />,
      title: "Engagement Analytics",
      description: "Measures participation, sentiment, and behavioral improvement."
    },
    {
      icon: <Network className="w-6 h-6 text-gray-700" />,
      title: "Seamless Integrations",
      description: "Connects with HRMS, performance tools, and communication platforms."
    }
  ];

  const faqs = [
    {
      question: "How does Lisa help managers become better coaches?",
      answer: "Lisa provides AI-guided templates, nudges, and performance insights that simplify coaching and help managers deliver actionable, timely feedback."
    },
    {
      question: "Can employees track their progress?",
      answer: "Yes. Employees can view goals, feedback history, and progress metrics in their personalized dashboards."
    },
    {
      question: "Does Lisa replace our performance management system?",
      answer: "Not necessarily—it enhances it. Lisa integrates with existing HR or performance tools to add continuous feedback and coaching capabilities."
    },
    {
      question: "Can Lisa support remote or hybrid teams?",
      answer: "Absolutely. Lisa enables virtual 1:1s, asynchronous check-ins, and feedback sharing across distributed teams."
    },
    {
      question: "Can we measure coaching impact?",
      answer: "Yes. Lisa's analytics link coaching frequency, quality, and outcomes directly to business KPIs like engagement, retention, and performance."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Lisa Performance Coaching - Turn Every Manager into a Coach</title>
        <meta name="description" content="Empower organizations to build a coaching culture with real-time feedback, AI-guided coaching tools, and continuous performance conversations." />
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
                      <Users className="w-4 h-4 mr-2" />
                      Performance Coaching
                    </Badge>
                    <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                      Turn Every Manager into a Coach. Turn Every Conversation into Growth.
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                      Lisa empowers organizations to build a coaching culture—where feedback, performance, and learning align seamlessly.
                    </p>
                    <div className="mb-8">
                      <ul className="space-y-4 text-gray-700">
                        <li className="flex items-start">
                          <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-lg">Real-time feedback and AI-guided coaching tools</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-lg">Continuous performance conversations, not annual reviews</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-lg">Insights that connect coaching impact to business outcomes</span>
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
                        <Users className="w-32 h-32 text-purple-300 mx-auto mb-4" />
                        <p className="text-gray-400 text-lg">Coaching Dashboard</p>
                      </div>
                    </div>
                    {/* Floating Elements */}
                    <div className="absolute -top-4 -right-4 w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center">
                      <MessageSquare className="w-8 h-8 text-purple-600" />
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
                How Lisa Transforms Performance Coaching
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                From manager to coach, from annual reviews to continuous growth—Lisa guides every step of the coaching journey.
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
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">1. AI-Guided Coaching</h3>
                    <p className="text-gray-600">Managers receive AI-powered prompts and templates to deliver effective coaching conversations.</p>
                  </div>
                </Reveal>
                
                {/* Step 2 */}
                <Reveal>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <MessageSquare className="w-8 h-8 text-gray-700" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">2. Continuous Feedback</h3>
                    <p className="text-gray-600">Real-time, two-way communication enables ongoing development and performance improvement.</p>
                  </div>
                </Reveal>
                
                {/* Step 3 */}
                <Reveal>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Award className="w-8 h-8 text-gray-700" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">3. Measurable Growth</h3>
                    <p className="text-gray-600">Track coaching impact and connect development to business outcomes and performance metrics.</p>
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
                Why Choose Lisa for Performance Coaching?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Transform your management culture with intelligent coaching tools and continuous performance development.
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
                Key Features for Performance Coaching
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Everything you need to build a coaching culture and drive continuous performance improvement.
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
                    <p className="text-gray-400 text-lg">Coaching Dashboard</p>
                    <p className="text-gray-300 text-sm">Real-time performance insights</p>
                  </div>
                </div>
                {/* Floating Stats */}
                <div className="absolute -top-6 -left-6 bg-white rounded-lg shadow-lg p-4 border border-gray-200">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-semibold text-gray-900">+85% Growth</span>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 bg-white rounded-lg shadow-lg p-4 border border-gray-200">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-semibold text-gray-900">Better Coaches</span>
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
                See the impact of intelligent performance coaching on your organization.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <Reveal>
                <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-gray-700" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">92%</h3>
                  <p className="text-gray-600">Manager Confidence</p>
                </div>
              </Reveal>
              
              <Reveal>
                <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-gray-700" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">87%</h3>
                  <p className="text-gray-600">Employee Engagement</p>
                </div>
              </Reveal>
              
              <Reveal>
                <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="w-8 h-8 text-gray-700" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">78%</h3>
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
                Everything you need to know about Lisa's intelligent performance coaching platform.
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

export default PerformanceCoaching;