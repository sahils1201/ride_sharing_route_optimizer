import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Brain, 
  Users, 
  TrendingUp, 
  Target, 
  BarChart3, 
  Globe,
  CheckCircle,
  Zap,
  Clock,
  Award,
  MessageSquare,
  BookOpen,
  BarChart,
  Settings,
  Smartphone,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Bell,
  Mail,
  Slack
} from 'lucide-react';
import { motion } from 'framer-motion';
import Reveal from '@/components/Reveal';
import Navbar from '../../components/Navbar';
import StickyTopBar from '../../components/StickyTopBar';
import { Footer } from '../../components/Footer';
import { Helmet } from 'react-helmet-async';

const JustInTime = () => {
  const [openFAQ, setOpenFAQ] = React.useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const benefits = [
    {
      icon: Clock,
      title: "Learning in the Flow of Work",
      description: "Deliver personalized nudges right inside your team's daily workflow — Slack, Teams, CRM, or email.",
      result: "No app-switching, no context loss — learning happens exactly where work happens."
    },
    {
      icon: Brain,
      title: "AI-Driven Relevance",
      description: "Lisa's AI analyzes role, performance data, and recent activity to surface content that fits the moment.",
      result: "Every suggestion is purposeful — not spammy — improving learner engagement and retention."
    },
    {
      icon: Zap,
      title: "Boost Productivity, Not Distraction",
      description: "Bite-sized, actionable learning cards appear when users need quick guidance.",
      result: "Reinforce behaviors, skills, and updates without interrupting workflows."
    },
    {
      icon: Globe,
      title: "Integrated with Business Systems",
      description: "Works seamlessly with tools your teams already use — Slack, Salesforce, MS Teams, Gmail, and more.",
      result: "Contextual triggers ensure learning aligns with day-to-day operations."
    },
    {
      icon: BarChart3,
      title: "Measure Impact in Real Time",
      description: "Track engagement, nudge effectiveness, and performance improvement through dashboards.",
      result: "Optimize learning campaigns based on what truly drives productivity."
    }
  ];

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Nudges",
      description: "Smart micro-prompts triggered by activity, role, or skill gap — delivered in-the-moment."
    },
    {
      icon: Globe,
      title: "Multi-Channel Delivery",
      description: "Integrates with Slack, CRM, Teams, and email to reach learners wherever they work."
    },
    {
      icon: Target,
      title: "Personalized Learning Moments",
      description: "Adapts nudges to user behavior and context for maximum relevance."
    },
    {
      icon: BookOpen,
      title: "Micro-Content Cards",
      description: "Deliver quick, focused insights or reminders — ideal for reinforcement learning."
    },
    {
      icon: Users,
      title: "Manager & Admin Controls",
      description: "Schedule nudges, set rules, and monitor campaign performance through an intuitive dashboard."
    },
    {
      icon: BarChart3,
      title: "Analytics & Optimization",
      description: "Get visibility into delivery metrics, engagement rates, and impact on KPIs."
    }
  ];

  const faqs = [
    {
      question: "What are \"Just-in-Time\" nudges?",
      answer: "Lisa's Just-in-Time nudges are short, AI-driven learning moments that appear within work tools — designed to guide, remind, or reinforce learning in real time."
    },
    {
      question: "Which platforms does Lisa integrate with?",
      answer: "Lisa integrates natively with Slack, MS Teams, Salesforce, HubSpot, Gmail, and other workplace apps."
    },
    {
      question: "How are nudges triggered?",
      answer: "Nudges are triggered based on role, performance metrics, behavior patterns, or specific business events — fully customizable by admins."
    },
    {
      question: "Can these nudges include multimedia or interactive content?",
      answer: "Yes. Nudges can include videos, quizzes, or links to deeper learning modules hosted on Lisa LMS or LXP."
    },
    {
      question: "How do we measure effectiveness?",
      answer: "You can track delivery rates, engagement levels, and impact on performance outcomes directly from Lisa's analytics dashboard."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Just-in-Time Learning - In-Work Learning Platform | Lisa</title>
        <meta name="description" content="Learning that meets you where you work. Lisa's Just-in-Time nudges deliver learning moments directly inside tools like Slack, CRM, and email." />
      </Helmet>
      
      <StickyTopBar />
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <Reveal>
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  {/* Left Side - Content */}
                  <div>
                    <Badge className="mb-4 bg-purple-100 text-purple-800 hover:bg-purple-100 inline-flex">
                      <Bell className="w-4 h-4 mr-2" />
                      Just-in-Time Learning
                    </Badge>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                      Learning That Meets You Where You Work
                    </h1>
                    <p className="text-xl text-gray-600 mb-8">
                      Lisa's Just-in-Time nudges deliver learning moments directly inside tools like Slack, CRM, and email — when and where they matter most.
                    </p>
                    <div className="mb-8">
                      <ul className="space-y-3 text-gray-700">
                        <li className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span>In-work learning recommendations powered by AI</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Context-aware nudges for higher productivity</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Seamless delivery across collaboration and business tools</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <a
                        href="/book-demo"
                        className="bg-black hover:bg-gray-800 text-white px-8 py-3 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105 shadow-md hover:shadow-lg inline-flex items-center justify-center"
                      >
                        Book a Demo
                      </a>
                    </div>
                  </div>
                  
                  {/* Right Side - Image Placeholder */}
                  <div className="flex justify-center lg:justify-end">
                    <div className="w-full max-w-md h-96 bg-white border border-gray-200 rounded-lg flex items-center justify-center">
                      <div className="text-center text-gray-500">
                        <div className="w-16 h-16 bg-gray-300 rounded-lg mx-auto mb-4 flex items-center justify-center">
                          <Bell className="w-8 h-8 text-gray-500" />
                        </div>
                        <p className="text-lg font-medium">Just-in-Time</p>
                        <p className="text-sm">Image Placeholder</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <Reveal>
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold text-gray-900 mb-4">
                    Why Choose Lisa Just-in-Time?
                  </h2>
                </div>
              </Reveal>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {benefits.map((benefit, index) => (
                  <Reveal key={index}>
                    <Card className="p-6 hover:shadow-lg transition-shadow border-0 bg-neutral-100 h-full">
                      <CardContent className="p-0 h-full flex flex-col">
                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                          <benefit.icon className="w-6 h-6 text-gray-700" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">
                          {benefit.title}
                        </h3>
                        <p className="text-gray-600 mb-4 flex-grow">
                          {benefit.description}
                        </p>
                        <p className="text-sm font-medium text-green-600">
                          {benefit.result}
                        </p>
                      </CardContent>
                    </Card>
                  </Reveal>
                ))}
              </div>
              
              <div className="text-center mt-12">
                <a
                  href="/book-demo"
                  className="bg-black hover:bg-gray-800 text-white px-8 py-3 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105 shadow-md hover:shadow-lg inline-flex items-center justify-center"
                >
                  Book a Demo
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <Reveal>
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold text-gray-900 mb-4">
                    Key Features of Lisa Just-in-Time
                  </h2>
                </div>
              </Reveal>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                  <Reveal key={index}>
                    <Card className="p-6 hover:shadow-lg transition-shadow border-0 bg-neutral-100 h-full">
                      <CardContent className="p-0 h-full flex flex-col">
                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                          <feature.icon className="w-6 h-6 text-gray-700" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">
                          {feature.title}
                        </h3>
                        <p className="text-gray-600 flex-grow">
                          {feature.description}
                        </p>
                      </CardContent>
                    </Card>
                  </Reveal>
                ))}
              </div>
              
              <div className="text-center mt-12">
                <a
                  href="/book-demo"
                  className="bg-black hover:bg-gray-800 text-white px-8 py-3 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105 shadow-md hover:shadow-lg inline-flex items-center justify-center"
                >
                  Book a Demo
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Reveal>
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold text-gray-900 mb-4">
                    Frequently Asked Questions
                  </h2>
                </div>
              </Reveal>
              
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <Reveal key={index}>
                    <Card className="border-0 bg-neutral-100 hover:shadow-lg transition-shadow">
                      <CardContent className="p-0">
                        <button
                          onClick={() => toggleFAQ(index)}
                          className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                        >
                          <div className="flex items-start space-x-4 flex-1">
                            <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                              <HelpCircle className="w-4 h-4 text-gray-700" />
                            </div>
                            <div className="flex-1">
                              <h3 className="text-lg font-semibold text-gray-900">
                                {faq.question}
                              </h3>
                            </div>
                          </div>
                          <div className="ml-4 flex-shrink-0">
                            {openFAQ === index ? (
                              <ChevronUp className="w-5 h-5 text-gray-500" />
                            ) : (
                              <ChevronDown className="w-5 h-5 text-gray-500" />
                            )}
                          </div>
                        </button>
                        {openFAQ === index && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="px-6 pb-6">
                              <div className="ml-12">
                                <p className="text-gray-600">
                                  {faq.answer}
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </CardContent>
                    </Card>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default JustInTime;