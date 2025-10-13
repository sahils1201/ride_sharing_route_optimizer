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

const LXP = () => {
  const [openFAQ, setOpenFAQ] = React.useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const benefits = [
    {
      icon: Brain,
      title: "Beyond Traditional LMS",
      description: "Unlike static LMS systems, Lisa brings dynamic, AI-powered recommendations, personalized feeds, and an engaging learner experience.",
      result: "Result: higher adoption and more relevant learning for every user."
    },
    {
      icon: Target,
      title: "Personalized Learning at Scale",
      description: "Adaptive learning paths tailored by AI using skills, role, and performance data.",
      result: "Learners get nudges, reminders, and recommended resources just when they need them."
    },
    {
      icon: Clock,
      title: "Faster Time-to-Productivity",
      description: "New hires ramp up quicker with contextual, role-based learning journeys.",
      result: "Managers see progress in real-time, reducing training overheads."
    },
    {
      icon: Users,
      title: "Engagement That Sticks",
      description: "Gamification, leaderboards, and learning communities create a culture of knowledge-sharing.",
      result: "Peer-to-peer discussions and feedback drive deeper engagement."
    },
    {
      icon: BarChart3,
      title: "Measurable Business Impact",
      description: "Built-in analytics link learning to KPIs like productivity, retention, and skill readiness.",
      result: "Prove the ROI of L&D investments with transparent dashboards."
    },
    {
      icon: Zap,
      title: "AI-Powered Content Creation",
      description: "Automatically generate microlearning content, assessments, and learning paths using advanced AI.",
      result: "Reduce content creation time by 80% while maintaining quality and relevance."
    }
  ];

  const features = [
    {
      icon: Brain,
      title: "AI-Driven Recommendations",
      description: "Intelligent suggestions for courses, content, and skills development."
    },
    {
      icon: MessageSquare,
      title: "Social & Collaborative Learning",
      description: "Forums, chats, and peer-led content to build a knowledge-sharing culture."
    },
    {
      icon: BookOpen,
      title: "Content Aggregation",
      description: "Connect internal training, external resources, and user-generated content into one seamless hub."
    },
    {
      icon: BarChart,
      title: "Personalized Dashboards",
      description: "Learners, managers, and admins each get interfaces tailored to their goals."
    },
    {
      icon: Award,
      title: "Gamification & Engagement",
      description: "Badges, rewards, and leaderboards keep motivation high."
    },
    {
      icon: TrendingUp,
      title: "Analytics & Reporting",
      description: "Real-time insights into engagement, performance, and learning outcomes."
    }
  ];

  const faqs = [
    {
      question: "How is Lisa different from a traditional LMS?",
      answer: "Lisa focuses on experience rather than just management. It personalizes content, fosters social learning, and ties learning to business outcomes."
    },
    {
      question: "Can Lisa integrate with our existing HRMS or CRM?",
      answer: "Yes. Lisa offers 100+ out-of-the-box integrations with tools like Workday, SAP, Salesforce, and MS Teams."
    },
    {
      question: "What kind of content can be hosted?",
      answer: "From videos and PDFs to SCORM/xAPI modules and user-generated microlearning — Lisa supports all major formats."
    },
    {
      question: "Does Lisa support mobile learning?",
      answer: "Absolutely. The platform is fully responsive with native mobile apps for learning on the go."
    },
    {
      question: "How does Lisa measure ROI of learning?",
      answer: "Through advanced analytics dashboards that track adoption, engagement, skill growth, and correlate them with productivity and retention metrics."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>LXP - Learning Experience Platform | Lisa</title>
        <meta name="description" content="Transform learning with our AI-powered Learning Experience Platform. Personalized, social, and data-driven learning experiences." />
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
                      Learning Experience Platform
                    </Badge>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                      Learning That Adapts, Engages, and Delivers Results
                    </h1>
                    <p className="text-xl text-gray-600 mb-8">
                      Lisa is the AI-first LXP designed for enterprises that want measurable learning impact.
                    </p>
                    <div className="mb-8">
                      <ul className="space-y-3 text-gray-700">
                        <li className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Personalized journeys by role, skills, and performance signals</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Social and collaborative learning built in</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Analytics that prove ROI and boost adoption</span>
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
                        <p className="text-lg font-medium">LXP Platform</p>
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
                    Why Choose Lisa LXP?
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
                    Key Features of Lisa LXP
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

export default LXP;