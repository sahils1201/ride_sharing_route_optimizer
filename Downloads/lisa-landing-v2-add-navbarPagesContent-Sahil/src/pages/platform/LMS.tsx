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
  ChevronUp
} from 'lucide-react';
import { motion } from 'framer-motion';
import Reveal from '@/components/Reveal';
import Navbar from '../../components/Navbar';
import StickyTopBar from '../../components/StickyTopBar';
import { Footer } from '../../components/Footer';
import { Helmet } from 'react-helmet-async';

const LMS = () => {
  const [openFAQ, setOpenFAQ] = React.useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const benefits = [
    {
      icon: Brain,
      title: "Unified Learning Management",
      description: "Manage courses, users, certifications, and assessments from a single intuitive dashboard.",
      result: "Simplify learning operations across geographies and departments."
    },
    {
      icon: Target,
      title: "Compliance Made Simple",
      description: "Automate training assignments and recertifications.",
      result: "Maintain audit-ready compliance reports for every learner, role, or regulation."
    },
    {
      icon: Clock,
      title: "Scalable Enterprise Performance",
      description: "Built to support large user bases with secure, high-performance architecture.",
      result: "Role-based permissions and granular controls ensure enterprise-grade governance."
    },
    {
      icon: Users,
      title: "Blended & Multi-Modal Learning",
      description: "Deliver instructor-led, virtual, and self-paced programs with equal ease.",
      result: "Integrate external content libraries and in-house modules seamlessly."
    },
    {
      icon: BarChart3,
      title: "Actionable Insights for L&D Teams",
      description: "Real-time analytics track completion, engagement, and knowledge retention.",
      result: "Identify learning gaps and optimize content for better outcomes."
    },
    {
      icon: Zap,
      title: "Automated Workflow Management",
      description: "Streamline enrollment, notifications, and progress tracking with intelligent automation.",
      result: "Reduce administrative overhead by 60% while improving learner experience."
    }
  ];

  const features = [
    {
      icon: BookOpen,
      title: "Course Management",
      description: "Create, assign, and track courses with flexible formats (SCORM, xAPI, video, docs, microlearning)."
    },
    {
      icon: Users,
      title: "User & Role Management",
      description: "Assign permissions, manage hierarchies, and track progress across departments or geographies."
    },
    {
      icon: Award,
      title: "Assessment & Certification",
      description: "Build quizzes, track scores, and auto-generate completion certificates."
    },
    {
      icon: Target,
      title: "Compliance Tracking",
      description: "Automate reminders and maintain audit-ready reports for industry or regulatory standards."
    },
    {
      icon: MessageSquare,
      title: "Blended Learning Delivery",
      description: "Combine classroom, virtual, and self-paced experiences in one cohesive platform."
    },
    {
      icon: BarChart3,
      title: "Advanced Reporting & Dashboards",
      description: "Get visual insights into learner activity, performance, and training effectiveness."
    }
  ];

  const faqs = [
    {
      question: "How is Lisa LMS different from other platforms?",
      answer: "Lisa LMS combines robust compliance tracking with modern UX and seamless scalability — designed for enterprises that need performance and control."
    },
    {
      question: "Does Lisa LMS support SCORM and xAPI content?",
      answer: "Yes. Lisa is fully compatible with SCORM 1.2/2004, xAPI, and AICC standards for smooth content delivery and tracking."
    },
    {
      question: "Can Lisa handle both online and classroom training?",
      answer: "Absolutely. The platform supports ILT (instructor-led training), VILT (virtual), and self-paced eLearning for complete flexibility."
    },
    {
      question: "What kind of analytics does Lisa offer?",
      answer: "You can track completion rates, learning hours, quiz scores, and even correlate learning data with business KPIs."
    },
    {
      question: "Is Lisa suitable for large organizations?",
      answer: "Yes. Lisa is built for scalability, handling thousands of learners with enterprise-grade security and performance."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>LMS - Learning Management System | Lisa</title>
        <meta name="description" content="Manage, deliver, and measure learning with ease. Lisa LMS helps organizations streamline training delivery, compliance, and performance tracking." />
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
                      Learning Management System
                    </Badge>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                      Manage, Deliver, and Measure Learning with Ease
                    </h1>
                    <p className="text-xl text-gray-600 mb-8">
                      Lisa LMS helps organizations streamline training delivery, compliance, and performance tracking — all from one intelligent platform.
                    </p>
                    <div className="mb-8">
                      <ul className="space-y-3 text-gray-700">
                        <li className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Centralized management for all learning programs</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Seamless delivery of SCORM/xAPI courses and blended learning</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Real-time tracking, reporting, and compliance monitoring</span>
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
                        <p className="text-lg font-medium">LMS Platform</p>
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
                    Why Choose Lisa LMS?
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
                    Key Features of Lisa LMS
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

export default LMS;