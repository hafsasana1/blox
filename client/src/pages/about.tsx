import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { Shield, Clock, Users, TrendingUp, Calculator, Award, ExternalLink } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: Clock,
      title: "Real-time Updates",
      description: "Our values are updated continuously to reflect the current market conditions and trading patterns."
    },
    {
      icon: Shield,
      title: "Transparent Methodology", 
      description: "We openly share how our values are calculated, unlike other platforms that keep their methods secret."
    },
    {
      icon: Users,
      title: "Community-Driven",
      description: "Our data comes from active traders in the community, ensuring accuracy and relevance."
    },
    {
      icon: TrendingUp,
      title: "Trend Analysis",
      description: "Advanced algorithms analyze market trends to predict value movements and trading opportunities."
    },
    {
      icon: Calculator,
      title: "Precise Calculations",
      description: "Our trade calculator uses exact values and demand metrics for the most accurate trade assessments."
    },
    {
      icon: Award,
      title: "Trusted Platform",
      description: "Used by thousands of traders daily, BloxCalc has become the go-to platform for reliable fruit values."
    }
  ];

  const team = [
    {
      name: "Development Team",
      role: "Platform Development",
      description: "Experienced developers ensuring the platform runs smoothly and efficiently."
    },
    {
      name: "Market Analysts", 
      role: "Value Research",
      description: "Dedicated researchers who monitor market trends and validate value data."
    },
    {
      name: "Community Managers",
      role: "User Support",
      description: "Active community members who gather feedback and assist users."
    }
  ];

  return (
    <>
      <Helmet>
        <title>About BloxCalc - Transparent Blox Fruits Trading Platform | BloxCalc</title>
        <meta name="description" content="Learn about BloxCalc's transparent methodology, real-time value calculations, and commitment to accurate Blox Fruits trading data. Discover why we're trusted by thousands." />
        <meta property="og:title" content="About BloxCalc - Transparent Blox Fruits Trading Platform" />
        <meta property="og:description" content="Transparent methodology, real-time values, and trusted by thousands of Blox Fruits traders." />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-b from-dark-900 to-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-teal-400 bg-clip-text text-transparent mb-6">
              About BloxCalc
            </h1>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto mb-8">
              We're building the most transparent and reliable Blox Fruits trading platform. 
              Our mission is to provide accurate, real-time values and trading insights that you can trust.
            </p>
          </div>

          {/* Mission Statement */}
          <div className="bg-dark-800/30 border border-dark-600 rounded-xl p-8 mb-16">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-white mb-6">Our Mission</h2>
              <p className="text-lg text-gray-300 mb-6">
                To create the most trusted and transparent Blox Fruits trading platform where every trader, 
                from beginners to experts, can make informed decisions with confidence.
              </p>
              <p className="text-gray-400">
                Unlike other platforms that hide their methodology, we believe in complete transparency. 
                We openly share how our values are calculated and continuously improve based on community feedback.
              </p>
            </div>
          </div>

          {/* Features Grid */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Why Choose BloxCalc?</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div 
                    key={index}
                    className="bg-dark-800/50 border border-dark-600 rounded-xl p-6 hover:border-gray-500 transition-all duration-300"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center mb-4">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                    <p className="text-gray-400">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* How We Calculate Values */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">How We Calculate Values</h2>
            <div className="bg-dark-800/30 border border-dark-600 rounded-xl p-8">
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold text-white mb-4">Our Transparent Process</h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-white text-sm font-bold">1</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">Community Data Collection</h4>
                        <p className="text-gray-400 text-sm">We gather trading data from active community members and verified trades.</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-white text-sm font-bold">2</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">Market Analysis</h4>
                        <p className="text-gray-400 text-sm">Our algorithms analyze trading patterns, demand fluctuations, and market trends.</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-white text-sm font-bold">3</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">Expert Validation</h4>
                        <p className="text-gray-400 text-sm">Experienced traders review and validate the calculated values for accuracy.</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-white text-sm font-bold">4</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">Real-time Updates</h4>
                        <p className="text-gray-400 text-sm">Values are continuously updated to reflect current market conditions.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-4">Factors We Consider</h3>
                  <div className="space-y-3">
                    <div className="bg-dark-700/50 rounded-lg p-4">
                      <h4 className="font-semibold text-white mb-2">Supply & Demand</h4>
                      <p className="text-gray-400 text-sm">How often fruits are traded and how much players want them.</p>
                    </div>
                    <div className="bg-dark-700/50 rounded-lg p-4">
                      <h4 className="font-semibold text-white mb-2">Game Updates</h4>
                      <p className="text-gray-400 text-sm">Changes in fruit abilities, nerfs, buffs, and new content releases.</p>
                    </div>
                    <div className="bg-dark-700/50 rounded-lg p-4">
                      <h4 className="font-semibold text-white mb-2">Trading History</h4>
                      <p className="text-gray-400 text-sm">Historical trading data to identify long-term trends and patterns.</p>
                    </div>
                    <div className="bg-dark-700/50 rounded-lg p-4">
                      <h4 className="font-semibold text-white mb-2">Community Feedback</h4>
                      <p className="text-gray-400 text-sm">Direct input from experienced traders and community leaders.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Team Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Our Team</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <div 
                  key={index}
                  className="bg-dark-800/50 border border-dark-600 rounded-xl p-6 text-center"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                  <div className="text-purple-400 font-medium mb-3">{member.role}</div>
                  <p className="text-gray-400 text-sm">{member.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Community Trust */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Trusted by the Community</h2>
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div className="bg-dark-800/30 border border-dark-600 rounded-xl p-6">
                <div className="text-3xl font-bold text-purple-400 mb-2">10K+</div>
                <div className="text-gray-400">Daily Users</div>
              </div>
              <div className="bg-dark-800/30 border border-dark-600 rounded-xl p-6">
                <div className="text-3xl font-bold text-blue-400 mb-2">50+</div>
                <div className="text-gray-400">Fruits Tracked</div>
              </div>
              <div className="bg-dark-800/30 border border-dark-600 rounded-xl p-6">
                <div className="text-3xl font-bold text-teal-400 mb-2">100K+</div>
                <div className="text-gray-400">Trades Calculated</div>
              </div>
              <div className="bg-dark-800/30 border border-dark-600 rounded-xl p-6">
                <div className="text-3xl font-bold text-green-400 mb-2">99.9%</div>
                <div className="text-gray-400">Uptime</div>
              </div>
            </div>
          </div>

          {/* Contact & Feedback */}
          <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-xl p-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">Get in Touch</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Have questions, suggestions, or want to contribute to making BloxCalc even better? 
              We'd love to hear from you!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link 
                href="/" 
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2"
                data-testid="cta-calculator"
              >
                <Calculator className="w-5 h-5" />
                <span>Try Our Calculator</span>
              </Link>
              <Link 
                href="/blog" 
                className="bg-dark-700 hover:bg-dark-600 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2"
              >
                <ExternalLink className="w-5 h-5" />
                <span>Read Our Blog</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}