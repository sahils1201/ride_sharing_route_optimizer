import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import Navbar from '../../components/Navbar';
import StickyTopBar from '../../components/StickyTopBar';
import { Footer } from '../../components/Footer';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { CheckCircle, BarChart3, TrendingUp, Target, Brain, Users, ChevronDown, ChevronUp, Activity, Eye, Zap, PieChart, AlertTriangle, FileText, Database, Settings } from 'lucide-react';
import Reveal from '../../components/Reveal';

const Pulse = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const benefits = [
    {
      icon: <BarChart3 className="w-6 h-6 text-gray-700" />,
      title: "End-to-End Learning Intelligence",
      description: "Pulse connects every learning touchpoint — from LMS courses to Just-in-Time nudges.",
      result: "Gain a unified, real-time view of learning activity, engagement, and impact."
    },
    {
      icon: <Target className="w-6 h-6 text-gray-700" />,
      title: "Skill Readiness at a Glance",
      description: "Visualize skill proficiency across roles, teams, and departments.",
      result: "Identify gaps, track progress, and align learning plans with business goals."
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-gray-700" />,
      title: "Measure What Matters",
      description: "Go beyond completion rates — see how learning influences productivity, retention, and performance.",
      result: "Build data-backed stories that show the ROI of every learning investment."
    },
    {
      icon: <Brain className="w-6 h-6 text-gray-700" />,
      title: "AI-Enhanced Insights",
      description: "Predict future learning needs and performance risks with AI-driven analytics.",
      result: "Automatically surface trends, correlations, and actionable recommendations."
    },
    {
      icon: <Users className="w-6 h-6 text-gray-700" />,
      title: "Customizable Dashboards for Every Stakeholder",
      description: "Give L&D leaders, managers, and executives the metrics they care about — without complex setup.",
      result: "Export, share, and visualize insights instantly."
    },
    {
      icon: <Database className="w-6 h-6 text-gray-700" />,
      title: "Cross-Platform Data Integration",
      description: "Pull insights from LMS, LXP, HRMS, and CRM systems into one central analytics layer.",
      result: "Unified data view across all learning and business systems for comprehensive insights."
    }
  ];

  const features = [
    {
      icon: <Activity className="w-6 h-6 text-gray-700" />,
      title: "Skill Heatmaps",
      description: "Visualize strengths and development areas across teams, roles, or regions."
    },
    {
      icon: <Eye className="w-6 h-6 text-gray-700" />,
      title: "Engagement Analytics",
      description: "Track logins, completions, content views, and session times to understand learner behavior."
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-gray-700" />,
      title: "Performance Correlation",
      description: "Connect learning outcomes with business metrics like sales performance, project delivery, and retention."
    },
    {
      icon: <Zap className="w-6 h-6 text-gray-700" />,
      title: "Predictive Insights",
      description: "AI models forecast skill gaps and engagement risks before they impact performance."
    },
    {
      icon: <PieChart className="w-6 h-6 text-gray-700" />,
      title: "ROI Dashboards",
      description: "Quantify the business value of training through adoption rates, cost savings, and productivity improvements."
    },
    {
      icon: <FileText className="w-6 h-6 text-gray-700" />,
      title: "Custom Reports & Alerts",
      description: "Create tailored reports and set up alerts for key performance changes."
    }
  ];

  const faqs = [
    {
      question: "What makes Lisa Pulse different from standard learning analytics?",
      answer: "Lisa Pulse goes beyond basic reporting to provide predictive insights, skill heatmaps, and ROI correlation. It connects learning data with business outcomes to show real impact."
    },
    {
      question: "Can Pulse integrate with our existing learning platforms?",
      answer: "Yes. Pulse integrates with LMS, LXP, HRMS, and CRM systems to create a unified analytics layer across all your learning touchpoints."
    },
    {
      question: "How does Pulse measure learning ROI?",
      answer: "Pulse correlates learning completion and engagement with business metrics like productivity, retention, and performance to quantify the actual business value of training investments."
    },
    {
      question: "Can I customize dashboards for different stakeholders?",
      answer: "Absolutely. Create tailored dashboards for L&D teams, managers, and executives with the specific metrics and visualizations each group needs."
    },
    {
      question: "Does Pulse provide predictive analytics?",
      answer: "Yes. Pulse uses AI to forecast skill gaps, identify at-risk learners, and predict future learning needs based on performance patterns and business trends."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Lisa Pulse - Learning Analytics & Business Intelligence</title>
        <meta name="description" content="Turn learning data into actionable insights with Lisa Pulse. Real-time dashboards, skill heatmaps, and ROI visibility for every learning initiative." />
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
                      <BarChart3 className="w-4 h-4 mr-2" />
                      Learning Analytics
                    </Badge>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                      From Learning Data to Business Intelligence
                    </h1>
                    <p className="text-xl text-gray-600 mb-8">
                      Lisa Pulse turns learning activity into actionable insights — helping you prove impact, optimize programs, and drive performance at scale.
                    </p>
                    <div className="mb-8">
                      <ul className="space-y-3 text-gray-700">
                        <li className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Real-time dashboards for engagement and adoption</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Skill heatmaps and performance tracking</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span>Clear ROI visibility for every learning initiative</span>
                        </li>
                      </ul>
                    </div>
                    <Button className="bg-black hover:bg-gray-800 text-white px-8 py-3 rounded-full text-lg font-medium transition-all duration-200 hover:scale-105 shadow-md hover:shadow-lg">
                      Book a Demo
                    </Button>
                  </div>
                  
                  {/* Right Side - Image Placeholder */}
                  <div className="flex justify-center">
                    <div className="w-full max-w-md h-96 bg-white border border-gray-200 rounded-lg flex items-center justify-center">
                      <BarChart3 className="w-24 h-24 text-gray-300" />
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
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Why Choose Lisa Pulse?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Transform learning data into strategic business intelligence with comprehensive analytics and AI-powered insights.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {benefits.map((benefit, index) => (
                <Reveal key={index}>
                  <Card className="h-full bg-neutral-100 border-0 shadow-sm hover:shadow-md transition-shadow duration-200">
                    <CardContent className="p-8">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
                        {benefit.icon}
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-4">
                        {benefit.title}
                      </h3>
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {benefit.description}
                      </p>
                      <div className="text-sm font-medium text-green-600">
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

        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Key Features of Lisa Pulse
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive analytics tools to measure, predict, and optimize learning impact across your organization.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {features.map((feature, index) => (
                <Reveal key={index}>
                  <Card className="h-full bg-neutral-100 border-0 shadow-sm hover:shadow-md transition-shadow duration-200">
                    <CardContent className="p-8">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
                        {feature.icon}
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-4">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {feature.description}
                      </p>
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

        {/* FAQs Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Everything you need to know about Lisa Pulse analytics and business intelligence.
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

export default Pulse;