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

const UpskillReskill = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const benefits = [
    {
      icon: <Brain className="w-6 h-6 text-gray-700" />,
      title: "AI-Driven Skill Intelligence",
      description: "Lisa maps every learner's skills, identifies gaps, and recommends personalized paths — ensuring your workforce is always aligned with evolving business needs.",
      result: "Data-backed growth plans that keep employees and organizations future-ready."
    },
    {
      icon: <Target className="w-6 h-6 text-gray-700" />,
      title: "Adaptive Learning That Evolves",
      description: "As skills and roles change, Lisa dynamically updates learning recommendations.",
      result: "Employees receive relevant content — not just more content — making learning efficient and impactful."
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-gray-700" />,
      title: "Personalized Journeys at Scale",
      description: "Every employee gets a customized pathway built on their current skills, performance signals, and career goals.",
      result: "Organizations can launch company-wide reskilling programs without manual curation."
    },
    {
      icon: <Globe className="w-6 h-6 text-gray-700" />,
      title: "Accelerate Internal Mobility",
      description: "Identify internal talent ready for new roles with Lisa's skill analytics.",
      result: "Empower employees to move across departments through targeted learning and role-readiness insights."
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-gray-700" />,
      title: "Build a Culture of Continuous Learning",
      description: "Leaderboards, microlearning, and peer-generated content drive ongoing engagement.",
      result: "Lisa transforms L&D from a checkbox exercise into a growth-driven experience."
    }
  ];

  const features = [
    {
      icon: <Brain className="w-6 h-6 text-gray-700" />,
      title: "AI Skill Graph",
      description: "Automatically identifies existing capabilities, gaps, and emerging skills across your workforce."
    },
    {
      icon: <Target className="w-6 h-6 text-gray-700" />,
      title: "Dynamic Learning Paths",
      description: "Curates personalized upskilling and reskilling journeys based on role, goals, and skill data."
    },
    {
      icon: <FileText className="w-6 h-6 text-gray-700" />,
      title: "Integrated Skill Frameworks",
      description: "Aligns with frameworks like SFIA, ESCO, and internal competency models."
    },
    {
      icon: <Bell className="w-6 h-6 text-gray-700" />,
      title: "Microlearning Library",
      description: "Delivers bite-sized, easy-to-digest lessons that fit into daily workflows."
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-gray-700" />,
      title: "Real-Time Analytics",
      description: "Tracks progress, skill mastery, and performance improvement over time."
    },
    {
      icon: <Zap className="w-6 h-6 text-gray-700" />,
      title: "Nudges & Automation",
      description: "Pushes timely learning recommendations inside Slack, CRM, or email."
    },
    {
      icon: <Users className="w-6 h-6 text-gray-700" />,
      title: "Internal Talent Insights",
      description: "Surface ready-to-promote employees with skill-readiness dashboards."
    },
    {
      icon: <Network className="w-6 h-6 text-gray-700" />,
      title: "Seamless Integrations",
      description: "Connects to HRMS, performance tools, and content providers for a unified ecosystem."
    }
  ];

  const faqs = [
    {
      question: "How does Lisa identify skill gaps?",
      answer: "Lisa's AI analyzes role data, performance metrics, and learning history to map skill proficiency and highlight gaps automatically."
    },
    {
      question: "Can Lisa support both upskilling and reskilling?",
      answer: "Yes. It builds personalized pathways for both improving existing skills and developing new ones aligned to business priorities."
    },
    {
      question: "Does Lisa integrate with our content providers?",
      answer: "Absolutely. Lisa connects to platforms like LinkedIn Learning, Coursera, Skillsoft, and internal libraries."
    },
    {
      question: "Can we track learning outcomes?",
      answer: "Yes. Lisa's analytics link learning data to performance, productivity, and career movement metrics."
    },
    {
      question: "Is it suitable for large, distributed teams?",
      answer: "Completely. Lisa scales globally with AI-driven personalization that adapts to any team size or structure."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Lisa Upskill & Reskill - Future-Proof Your Workforce with AI-Driven Learning</title>
        <meta name="description" content="Close skill gaps, drive growth, and prepare teams for what's next with AI-mapped learning paths and personalized skill journeys." />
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
                      <Brain className="w-4 h-4 mr-2" />
                      AI-Driven Learning
                    </Badge>
                    <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                      Future-Proof Your Workforce with AI-Driven Upskilling & Reskilling
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                      Lisa helps enterprises close skill gaps, drive growth, and prepare teams for what's next.
                    </p>
                    <div className="mb-8">
                      <ul className="space-y-4 text-gray-700">
                        <li className="flex items-start">
                          <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-lg">AI-mapped learning paths aligned to business goals</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-lg">Personalized skill journeys by role, function, and career stage</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-lg">Analytics that reveal progress, proficiency, and impact</span>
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
                        <Brain className="w-32 h-32 text-purple-300 mx-auto mb-4" />
                        <p className="text-gray-400 text-lg">Skill Development Dashboard</p>
                      </div>
                    </div>
                    {/* Floating Elements */}
                    <div className="absolute -top-4 -right-4 w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center">
                      <TrendingUp className="w-8 h-8 text-purple-600" />
                    </div>
                    <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                      <Target className="w-6 h-6 text-green-600" />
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
                How Lisa Transforms Skills Development
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                From skill assessment to career advancement, Lisa guides every step of the learning journey.
              </p>
            </div>
            
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-3 gap-8">
                {/* Step 1 */}
                <Reveal>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Brain className="w-8 h-8 text-gray-700" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">1. Skill Assessment</h3>
                    <p className="text-gray-600">Lisa analyzes current skills, identifies gaps, and maps personalized learning paths.</p>
                  </div>
                </Reveal>
                
                {/* Step 2 */}
                <Reveal>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <BookOpen className="w-8 h-8 text-gray-700" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">2. Adaptive Learning</h3>
                    <p className="text-gray-600">AI-curated content adapts to learning pace and evolving skill requirements.</p>
                  </div>
                </Reveal>
                
                {/* Step 3 */}
                <Reveal>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Award className="w-8 h-8 text-gray-700" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">3. Career Ready</h3>
                    <p className="text-gray-600">Employees are equipped with in-demand skills and ready for new opportunities.</p>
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
                Why Choose Lisa for Upskilling & Reskilling?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Transform your workforce development with intelligent automation and measurable results.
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
                Key Features for Upskill & Reskill
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Everything you need to develop skills and prepare your workforce for the future.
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
                    <p className="text-gray-400 text-lg">Skills Dashboard</p>
                    <p className="text-gray-300 text-sm">Real-time skill tracking</p>
                  </div>
                </div>
                {/* Floating Stats */}
                <div className="absolute -top-6 -left-6 bg-white rounded-lg shadow-lg p-4 border border-gray-200">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-semibold text-gray-900">+90% Skills</span>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 bg-white rounded-lg shadow-lg p-4 border border-gray-200">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-semibold text-gray-900">Future Ready</span>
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
                See the impact of intelligent upskilling and reskilling on your organization.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <Reveal>
                <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-gray-700" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">85%</h3>
                  <p className="text-gray-600">Faster Skill Development</p>
                </div>
              </Reveal>
              
              <Reveal>
                <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-gray-700" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">92%</h3>
                  <p className="text-gray-600">Employee Engagement</p>
                </div>
              </Reveal>
              
              <Reveal>
                <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="w-8 h-8 text-gray-700" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">78%</h3>
                  <p className="text-gray-600">Internal Mobility</p>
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
                Everything you need to know about Lisa's intelligent upskilling and reskilling platform.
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

export default UpskillReskill;