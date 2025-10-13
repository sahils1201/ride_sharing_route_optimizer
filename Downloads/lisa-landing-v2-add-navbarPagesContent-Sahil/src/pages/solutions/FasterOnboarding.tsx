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

const Onboarding = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const benefits = [
    {
      icon: <Brain className="w-6 h-6 text-gray-700" />,
      title: "Beyond Traditional Training",
      description: "Forget static onboarding checklists. Lisa personalizes every new hire's journey based on their role, department, and experience level.",
      result: "Faster ramp-up, less manual effort, and consistent onboarding across teams."
    },
    {
      icon: <Target className="w-6 h-6 text-gray-700" />,
      title: "Role-Based Journeys that Scale",
      description: "AI creates structured, contextual learning paths that guide employees through what they need to know — and when.",
      result: "New hires receive nudges, resources, and feedback exactly when they need them."
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-gray-700" />,
      title: "Faster Time-to-Productivity",
      description: "Enable new hires to hit the ground running.",
      result: "Managers can track readiness, engagement, and completion in real time — reducing training overhead and improving efficiency."
    },
    {
      icon: <Globe className="w-6 h-6 text-gray-700" />,
      title: "Consistent Experience Across Locations",
      description: "Deliver uniform onboarding globally while still tailoring content to regional needs.",
      result: "Lisa ensures every employee starts with the same foundation, no matter where they are."
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-gray-700" />,
      title: "Data That Proves Impact",
      description: "Track completion rates, time-to-productivity, and knowledge retention.",
      result: "Lisa's analytics tie onboarding success directly to business outcomes like performance and retention."
    },
    {
      icon: <Shield className="w-6 h-6 text-gray-700" />,
      title: "Compliance & Security Built-In",
      description: "Ensure new hires complete required compliance training and security protocols from day one.",
      result: "Automated compliance tracking and secure onboarding processes protect your organization."
    }
  ];

  const features = [
    {
      icon: <Brain className="w-6 h-6 text-gray-700" />,
      title: "AI-Guided Learning Journeys",
      description: "Automatically tailor onboarding paths for each role, function, or region."
    },
    {
      icon: <FileText className="w-6 h-6 text-gray-700" />,
      title: "Prebuilt Templates",
      description: "Use customizable onboarding blueprints to get started instantly."
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-gray-700" />,
      title: "Progress Tracking Dashboards",
      description: "Managers can monitor progress, engagement, and readiness in real time."
    },
    {
      icon: <Bell className="w-6 h-6 text-gray-700" />,
      title: "Smart Nudges & Reminders",
      description: "Automated prompts keep learners on track and engaged."
    },
    {
      icon: <Play className="w-6 h-6 text-gray-700" />,
      title: "Content Flexibility",
      description: "Host videos, PDFs, SCORM/xAPI modules, and interactive quizzes — all in one place."
    },
    {
      icon: <Award className="w-6 h-6 text-gray-700" />,
      title: "Gamified Experience",
      description: "Badges, milestones, and peer recognition drive motivation and completion."
    }
  ];

  const faqs = [
    {
      question: "How does Lisa make onboarding faster?",
      answer: "By creating AI-guided, role-based learning paths that adapt to each new hire and automate manual tracking."
    },
    {
      question: "Can Lisa integrate with our HR tools?",
      answer: "Yes. Lisa connects with major HRMS platforms like Workday, SAP, and BambooHR for seamless automation."
    },
    {
      question: "Can we use our existing onboarding content?",
      answer: "Absolutely. You can import your own materials or combine them with Lisa's built-in templates."
    },
    {
      question: "Does Lisa support remote or hybrid onboarding?",
      answer: "Yes, the platform is fully mobile and remote-ready for distributed teams."
    },
    {
      question: "Can managers track progress and completion?",
      answer: "Managers get real-time dashboards showing engagement, readiness, and learning milestones."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Lisa Onboarding - Get New Hires Productive in Days, Not Months</title>
        <meta name="description" content="Streamline onboarding with AI-guided learning journeys, real-time tracking, and measurable productivity outcomes. Get new hires productive faster." />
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
                      Smart Onboarding
                    </Badge>
                    <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                      Get New Hires Productive in Days, Not Months
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                      Lisa streamlines onboarding with AI-guided learning journeys, real-time tracking, and measurable productivity outcomes.
                    </p>
                    <div className="mb-8">
                      <ul className="space-y-4 text-gray-700">
                        <li className="flex items-start">
                          <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-lg">Role-based onboarding paths powered by AI</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-lg">Prebuilt templates for every function</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-lg">Real-time visibility into progress and readiness</span>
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
                        <p className="text-gray-400 text-lg">Onboarding Dashboard</p>
                      </div>
                    </div>
                    {/* Floating Elements */}
                    <div className="absolute -top-4 -right-4 w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center">
                      <Brain className="w-8 h-8 text-purple-600" />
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
                How Lisa Transforms Onboarding
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                From day one to full productivity, Lisa guides every step of the journey.
              </p>
            </div>
            
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-3 gap-8">
                {/* Step 1 */}
                <Reveal>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <User className="w-8 h-8 text-gray-700" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">1. AI Assessment</h3>
                    <p className="text-gray-600">Lisa analyzes role, experience, and learning preferences to create a personalized path.</p>
                  </div>
                </Reveal>
                
                {/* Step 2 */}
                <Reveal>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <BookOpen className="w-8 h-8 text-gray-700" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">2. Guided Learning</h3>
                    <p className="text-gray-600">New hires follow AI-curated content with smart nudges and real-time feedback.</p>
                  </div>
                </Reveal>
                
                {/* Step 3 */}
                <Reveal>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Award className="w-8 h-8 text-gray-700" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">3. Productivity Ready</h3>
                    <p className="text-gray-600">Managers track readiness and new hires are productive from day one.</p>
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
                Why Choose Lisa for Onboarding?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Transform your onboarding process with intelligent automation and measurable results.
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
                Key Features for Faster Onboarding
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Everything you need to get new hires productive quickly and efficiently.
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
                    <p className="text-gray-400 text-lg">Onboarding Dashboard</p>
                    <p className="text-gray-300 text-sm">Real-time progress tracking</p>
                  </div>
                </div>
                {/* Floating Stats */}
                <div className="absolute -top-6 -left-6 bg-white rounded-lg shadow-lg p-4 border border-gray-200">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-semibold text-gray-900">+85% Faster</span>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 bg-white rounded-lg shadow-lg p-4 border border-gray-200">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-semibold text-gray-900">100% Ready</span>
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
                See the impact of intelligent onboarding on your organization.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <Reveal>
                <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-gray-700" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">75%</h3>
                  <p className="text-gray-600">Faster Time-to-Productivity</p>
                </div>
              </Reveal>
              
              <Reveal>
                <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-gray-700" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">95%</h3>
                  <p className="text-gray-600">New Hire Satisfaction</p>
                </div>
              </Reveal>
              
              <Reveal>
                <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="w-8 h-8 text-gray-700" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">60%</h3>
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
                Everything you need to know about Lisa's intelligent onboarding platform.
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

export default Onboarding;
