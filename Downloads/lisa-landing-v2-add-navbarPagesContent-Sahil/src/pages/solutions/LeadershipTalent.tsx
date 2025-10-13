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

const LeadershipTalent = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const benefits = [
    {
      icon: <Brain className="w-6 h-6 text-gray-700" />,
      title: "Identify Future Leaders Early",
      description: "Lisa's AI analyzes performance, skill, and behavioral data to surface high-potential talent.",
      result: "Organizations can nurture emerging leaders before opportunities arise — not after."
    },
    {
      icon: <Target className="w-6 h-6 text-gray-700" />,
      title: "Design Personalized Leadership Journeys",
      description: "No two leaders grow the same way. Lisa creates adaptive learning paths aligned to each leader's role, goals, and strengths.",
      result: "Targeted growth that drives measurable transformation."
    },
    {
      icon: <BookOpen className="w-6 h-6 text-gray-700" />,
      title: "Develop Core Leadership Skills That Scale",
      description: "From emotional intelligence to decision-making and communication, Lisa delivers curated programs that evolve with your leadership framework.",
      result: "Microlearning, coaching, and reflection tools ensure practical skill application."
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-gray-700" />,
      title: "Strengthen Succession Planning",
      description: "Easily identify readiness levels for key roles and build bench strength.",
      result: "Lisa provides leadership heatmaps and predictive analytics to help HR teams plan proactively."
    },
    {
      icon: <Heart className="w-6 h-6 text-gray-700" />,
      title: "Drive a Culture of Continuous Leadership",
      description: "Lisa integrates leadership development into daily workflows with nudges, peer learning, and continuous reflection — ensuring leadership becomes a shared mindset, not a title.",
      result: "Leadership development becomes part of daily work culture."
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-gray-700" />,
      title: "Measure Leadership Impact with Confidence",
      description: "Leadership growth is measurable. Lisa's analytics track engagement, behavioral change, and performance outcomes — tying leadership investment directly to business impact.",
      result: "Finally, you can measure the ROI of your leadership development programs."
    }
  ];

  const features = [
    {
      icon: <Brain className="w-6 h-6 text-gray-700" />,
      title: "AI Talent Identification",
      description: "Detects emerging leaders based on skill data, feedback, and performance trends."
    },
    {
      icon: <Target className="w-6 h-6 text-gray-700" />,
      title: "Personalized Leadership Journeys",
      description: "Custom learning paths by role, level, and competency framework."
    },
    {
      icon: <MessageSquare className="w-6 h-6 text-gray-700" />,
      title: "Integrated Coaching Tools",
      description: "Combine self-paced learning with 1:1 and group coaching experiences."
    },
    {
      icon: <BookOpen className="w-6 h-6 text-gray-700" />,
      title: "Skill Framework Alignment",
      description: "Syncs with internal leadership competency models or frameworks like Korn Ferry and SHL."
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-gray-700" />,
      title: "Succession Planning Dashboards",
      description: "Visualize leadership readiness, gaps, and risk in real time."
    },
    {
      icon: <Activity className="w-6 h-6 text-gray-700" />,
      title: "Behavioral Analytics",
      description: "Measure leadership mindset shifts and engagement growth."
    },
    {
      icon: <Users className="w-6 h-6 text-gray-700" />,
      title: "Social Learning Spaces",
      description: "Encourage cross-level collaboration, mentorship, and peer reflection."
    },
    {
      icon: <Network className="w-6 h-6 text-gray-700" />,
      title: "Seamless Integrations",
      description: "Works with HRMS, LMS, and performance management platforms."
    }
  ];

  const faqs = [
    {
      question: "How does Lisa identify leadership potential?",
      answer: "Lisa uses AI to analyze data from performance reviews, feedback, and learning engagement to pinpoint high-potential employees."
    },
    {
      question: "Can Lisa support multiple levels of leadership development?",
      answer: "Yes. Lisa designs journeys for emerging, mid-level, and senior leaders — all tailored to role and business goals."
    },
    {
      question: "Can we integrate our existing leadership frameworks?",
      answer: "Absolutely. Lisa supports custom competency models and integrates seamlessly with your existing systems."
    },
    {
      question: "How does Lisa track leadership effectiveness?",
      answer: "Through analytics that measure engagement, behavioral change, and business outcomes linked to leadership growth."
    },
    {
      question: "Is Lisa suitable for large, global organizations?",
      answer: "Yes. Lisa scales easily across geographies and offers multilingual, localized learning experiences."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Lisa Leadership & Talent Development - Build the Leaders of Tomorrow, Today</title>
        <meta name="description" content="Identify, develop, and empower future leaders through AI-driven learning, coaching, and analytics. Build leadership talent at scale." />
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
                      <Star className="w-4 h-4 mr-2" />
                      Leadership Development
                    </Badge>
                    <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                      Build the Leaders of Tomorrow, Today.
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                      Lisa helps organizations identify, develop, and empower future leaders through AI-driven learning, coaching, and analytics.
                    </p>
                    <div className="mb-8">
                      <ul className="space-y-4 text-gray-700">
                        <li className="flex items-start">
                          <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-lg">Personalized leadership journeys for every level</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-lg">AI-powered insights to identify and develop high-potential talent</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-lg">Real-time analytics to measure readiness and impact</span>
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
                        <Star className="w-32 h-32 text-purple-300 mx-auto mb-4" />
                        <p className="text-gray-400 text-lg">Leadership Dashboard</p>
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
                How Lisa Transforms Leadership Development
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                From talent identification to leadership excellence, Lisa guides every step of the leadership journey.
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
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">1. AI Talent Identification</h3>
                    <p className="text-gray-600">Lisa analyzes performance, skills, and behavioral data to identify high-potential leaders.</p>
                  </div>
                </Reveal>
                
                {/* Step 2 */}
                <Reveal>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Target className="w-8 h-8 text-gray-700" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">2. Personalized Development</h3>
                    <p className="text-gray-600">AI creates adaptive learning paths tailored to each leader's role, goals, and strengths.</p>
                  </div>
                </Reveal>
                
                {/* Step 3 */}
                <Reveal>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Award className="w-8 h-8 text-gray-700" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">3. Leadership Excellence</h3>
                    <p className="text-gray-600">Track readiness, measure impact, and build a pipeline of future-ready leaders.</p>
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
                Why Choose Lisa for Leadership & Talent Development?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Transform your leadership pipeline with intelligent talent identification and personalized development programs.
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
                Key Features for Leadership & Talent Development
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Everything you need to identify, develop, and empower future leaders at scale.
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
                    <p className="text-gray-400 text-lg">Leadership Dashboard</p>
                    <p className="text-gray-300 text-sm">Real-time talent insights</p>
                  </div>
                </div>
                {/* Floating Stats */}
                <div className="absolute -top-6 -left-6 bg-white rounded-lg shadow-lg p-4 border border-gray-200">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-semibold text-gray-900">+90% Leaders</span>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 bg-white rounded-lg shadow-lg p-4 border border-gray-200">
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-blue-600" />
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
                See the impact of intelligent leadership development on your organization.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <Reveal>
                <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-gray-700" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">88%</h3>
                  <p className="text-gray-600">Leadership Readiness</p>
                </div>
              </Reveal>
              
              <Reveal>
                <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-gray-700" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">92%</h3>
                  <p className="text-gray-600">Talent Retention</p>
                </div>
              </Reveal>
              
              <Reveal>
                <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="w-8 h-8 text-gray-700" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">85%</h3>
                  <p className="text-gray-600">Succession Coverage</p>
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
                Everything you need to know about Lisa's intelligent leadership and talent development platform.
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

export default LeadershipTalent;