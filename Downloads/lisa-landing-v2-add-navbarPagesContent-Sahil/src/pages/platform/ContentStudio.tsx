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
  Edit,
  FileText,
  Upload,
  Eye
} from 'lucide-react';
import { motion } from 'framer-motion';
import Reveal from '@/components/Reveal';
import Navbar from '../../components/Navbar';
import StickyTopBar from '../../components/StickyTopBar';
import { Footer } from '../../components/Footer';
import { Helmet } from 'react-helmet-async';

const ContentStudio = () => {
  const [openFAQ, setOpenFAQ] = React.useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const benefits = [
    {
      icon: Zap,
      title: "Faster Content Creation",
      description: "Build engaging, multimedia-rich courses in minutes with AI-assisted authoring.",
      result: "Templates, drag-and-drop editing, and automated formatting simplify content design."
    },
    {
      icon: Target,
      title: "Centralized Control & Organization",
      description: "Manage all training materials — from PDFs and videos to SCORM modules — in one unified library.",
      result: "Control access, versions, and permissions with ease."
    },
    {
      icon: Brain,
      title: "AI-Powered Assistance",
      description: "Auto-generate outlines, quiz questions, and summaries using AI.",
      result: "Get real-time content enhancement suggestions to improve clarity and engagement."
    },
    {
      icon: Globe,
      title: "Seamless Distribution Across Platforms",
      description: "Publish once and deliver content anywhere — your LMS, LXP, or mobile learning app.",
      result: "Maintain consistency while adapting delivery formats automatically."
    },
    {
      icon: BarChart3,
      title: "Performance Insights for Every Asset",
      description: "Track how each piece of content performs — views, completions, engagement time, and feedback.",
      result: "Identify top-performing assets and update underperforming ones instantly."
    },
    {
      icon: Users,
      title: "Collaborative Content Development",
      description: "Enable multiple team members to work together on content creation with real-time collaboration.",
      result: "Streamline review processes and ensure consistent quality across all learning materials."
    }
  ];

  const features = [
    {
      icon: Brain,
      title: "AI-Assisted Authoring Tools",
      description: "Create courses, lessons, and assessments faster with smart prompts and auto-formatting."
    },
    {
      icon: Edit,
      title: "Drag-and-Drop Editor",
      description: "Effortlessly build modules using multimedia, interactions, and templates — no coding needed."
    },
    {
      icon: FileText,
      title: "Content Versioning & Access Control",
      description: "Manage updates, approvals, and permissions with transparent version history."
    },
    {
      icon: Upload,
      title: "Multi-Format Publishing",
      description: "Export content to SCORM, xAPI, or video formats for compatibility across platforms."
    },
    {
      icon: Users,
      title: "Collaboration & Review Workflows",
      description: "Enable multiple creators and reviewers to co-edit, comment, and approve content efficiently."
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description: "See what learners engage with most — refine content based on usage and feedback data."
    }
  ];

  const faqs = [
    {
      question: "What makes Lisa Content Studio different from traditional authoring tools?",
      answer: "Lisa Studio blends AI assistance with collaboration, version control, and analytics — giving you both speed and strategy in one tool."
    },
    {
      question: "Do I need design or technical skills to use it?",
      answer: "Not at all. The intuitive drag-and-drop interface and AI prompts make content creation simple for anyone in L&D."
    },
    {
      question: "Can I import existing content into Lisa Studio?",
      answer: "Yes. You can upload videos, PDFs, SCORM, and xAPI content directly into the platform."
    },
    {
      question: "Does it integrate with Lisa LMS and LXP?",
      answer: "Seamlessly. You can publish courses directly to Lisa LMS or LXP with one click."
    },
    {
      question: "Can I track how my content performs?",
      answer: "Absolutely. Built-in analytics show engagement rates, learner feedback, and completion metrics for every asset."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Content Studio - Content Creation Platform | Lisa</title>
        <meta name="description" content="Create, curate, and control learning content — all in one place. Lisa Content Studio empowers L&D teams to design, organize, and publish impactful learning content." />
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
                      <Brain className="w-4 h-4 mr-2" />
                      Content Creation Platform
                    </Badge>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                      Create, Curate, and Control Learning Content — All in One Place
                    </h1>
                    <p className="text-xl text-gray-600 mb-8">
                      Lisa Content Studio empowers L&D teams to design, organize, and publish impactful learning content without the complexity.
                    </p>
                    <div className="mb-8">
                      <ul className="space-y-3 text-gray-700">
                        <li className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Rapid course creation with AI assistance</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Centralized content management and version control</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Seamless publishing across LMS, LXP, and mobile</span>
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
                          <Brain className="w-8 h-8 text-gray-500" />
                        </div>
                        <p className="text-lg font-medium">Content Studio</p>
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
                    Why Choose Lisa Content Studio?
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
                    Key Features of Lisa Content Studio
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

export default ContentStudio;