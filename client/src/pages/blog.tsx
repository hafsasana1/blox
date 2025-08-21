import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { Calendar, User, ArrowRight, TrendingUp, BookOpen, Target } from "lucide-react";

export default function Blog() {
  const blogPosts = [
    {
      title: "Complete Blox Fruits Trading Guide 2025",
      excerpt: "Master the art of trading with our comprehensive guide covering values, trends, and winning strategies.",
      author: "BloxCalc Team",
      date: "January 15, 2025",
      readTime: "8 min read",
      category: "Trading Guide",
      slug: "complete-trading-guide-2025",
      featured: true
    },
    {
      title: "Understanding Fruit Values and Market Trends",
      excerpt: "Learn how fruit values are determined and how to spot market trends before they happen.",
      author: "BloxCalc Team", 
      date: "January 12, 2025",
      readTime: "6 min read",
      category: "Market Analysis",
      slug: "understanding-fruit-values-trends"
    },
    {
      title: "Top 10 Most Valuable Fruits Right Now",
      excerpt: "Discover which fruits are commanding the highest values in the current trading market.",
      author: "BloxCalc Team",
      date: "January 10, 2025", 
      readTime: "5 min read",
      category: "Rankings",
      slug: "top-10-valuable-fruits"
    },
    {
      title: "How to Avoid Common Trading Mistakes",
      excerpt: "Protect yourself from scams and bad trades with these essential trading safety tips.",
      author: "BloxCalc Team",
      date: "January 8, 2025",
      readTime: "7 min read", 
      category: "Safety",
      slug: "avoid-trading-mistakes"
    },
    {
      title: "Seasonal Trading Patterns in Blox Fruits",
      excerpt: "Understand how game updates and events affect fruit values throughout the year.",
      author: "BloxCalc Team",
      date: "January 5, 2025",
      readTime: "6 min read",
      category: "Market Analysis", 
      slug: "seasonal-trading-patterns"
    },
    {
      title: "Building Your First Million Value Trade",
      excerpt: "Step-by-step strategy for new traders to build up to high-value trading opportunities.",
      author: "BloxCalc Team",
      date: "January 3, 2025",
      readTime: "9 min read",
      category: "Strategy",
      slug: "first-million-value-trade"
    }
  ];

  const categories = [
    { name: "Trading Guide", count: 8, icon: "fas fa-exchange-alt" },
    { name: "Market Analysis", count: 6, icon: "fas fa-chart-line" },
    { name: "Rankings", count: 4, icon: "fas fa-trophy" },
    { name: "Safety", count: 3, icon: "fas fa-shield-alt" },
    { name: "Strategy", count: 5, icon: "fas fa-chess" }
  ];

  return (
    <>
      <Helmet>
        <title>Blox Fruits Trading Blog - Tips, Guides & Market Analysis | BloxCalc</title>
        <meta name="description" content="Expert Blox Fruits trading insights, market analysis, and comprehensive guides. Stay ahead with our latest trading tips and value predictions." />
        <meta property="og:title" content="Blox Fruits Trading Blog - Tips, Guides & Market Analysis" />
        <meta property="og:description" content="Expert Blox Fruits trading insights, market analysis, and comprehensive guides." />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-b from-dark-900 to-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-teal-400 bg-clip-text text-transparent mb-6">
              Trading Insights & Guides
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Master Blox Fruits trading with expert insights, market analysis, and comprehensive guides 
              from the BloxCalc team. Stay ahead of the market with our latest research and trends.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link 
                href="/" 
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2"
                data-testid="cta-calculator"
              >
                <i className="fas fa-calculator"></i>
                <span>Try Calculator</span>
              </Link>
              <Link 
                href="/fruits-values" 
                className="bg-dark-700 hover:bg-dark-600 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2"
              >
                <TrendingUp className="w-5 h-5" />
                <span>View Values</span>
              </Link>
            </div>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Featured Post */}
              {blogPosts.find(post => post.featured) && (
                <div className="mb-12">
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
                    <Target className="w-6 h-6 text-purple-400" />
                    <span>Featured Article</span>
                  </h2>
                  {(() => {
                    const featured = blogPosts.find(post => post.featured)!;
                    return (
                      <article className="bg-dark-800/50 border border-dark-600 rounded-xl p-8 hover:border-gray-500 transition-all duration-300">
                        <div className="flex items-center space-x-3 mb-4">
                          <span className="bg-purple-500/20 text-purple-400 px-3 py-1 rounded-full text-sm font-medium">
                            {featured.category}
                          </span>
                          <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-sm font-medium">
                            Featured
                          </span>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4 hover:text-purple-400 transition-colors">
                          {featured.title}
                        </h3>
                        <p className="text-gray-300 mb-6 text-lg">{featured.excerpt}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4 text-sm text-gray-400">
                            <div className="flex items-center space-x-1">
                              <User className="w-4 h-4" />
                              <span>{featured.author}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Calendar className="w-4 h-4" />
                              <span>{featured.date}</span>
                            </div>
                            <span>{featured.readTime}</span>
                          </div>
                          <div className="flex items-center space-x-1 text-purple-400 hover:text-purple-300 transition-colors cursor-pointer">
                            <span>Read More</span>
                            <ArrowRight className="w-4 h-4" />
                          </div>
                        </div>
                      </article>
                    );
                  })()}
                </div>
              )}

              {/* Blog Posts Grid */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
                  <BookOpen className="w-6 h-6 text-blue-400" />
                  <span>Latest Articles</span>
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {blogPosts.filter(post => !post.featured).map((post) => (
                    <article 
                      key={post.slug}
                      className="bg-dark-800/50 border border-dark-600 rounded-xl p-6 hover:border-gray-500 transition-all duration-300 group cursor-pointer"
                      data-testid={`blog-post-${post.slug}`}
                    >
                      <div className="mb-4">
                        <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm font-medium">
                          {post.category}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-gray-300 mb-4">{post.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-400 space-y-1">
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-3 h-3" />
                            <span>{post.date}</span>
                          </div>
                          <div>{post.readTime}</div>
                        </div>
                        <div className="flex items-center space-x-1 text-purple-400 group-hover:text-purple-300 transition-colors">
                          <span className="text-sm">Read More</span>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Categories */}
              <div className="bg-dark-800/30 border border-dark-600 rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">Categories</h3>
                <div className="space-y-3">
                  {categories.map((category) => (
                    <div 
                      key={category.name}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-dark-700/50 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center space-x-3">
                        <i className={`${category.icon} text-purple-400`}></i>
                        <span className="text-white">{category.name}</span>
                      </div>
                      <span className="text-gray-400 text-sm">{category.count}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div className="bg-dark-800/30 border border-dark-600 rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">Quick Access</h3>
                <div className="space-y-3">
                  <Link 
                    href="/"
                    className="block p-3 rounded-lg hover:bg-dark-700/50 transition-colors text-gray-300 hover:text-white"
                  >
                    <div className="flex items-center space-x-3">
                      <i className="fas fa-calculator text-purple-400"></i>
                      <span>Trade Calculator</span>
                    </div>
                  </Link>
                  <Link 
                    href="/fruits-values"
                    className="block p-3 rounded-lg hover:bg-dark-700/50 transition-colors text-gray-300 hover:text-white"
                  >
                    <div className="flex items-center space-x-3">
                      <i className="fas fa-chart-line text-blue-400"></i>
                      <span>Fruit Values</span>
                    </div>
                  </Link>
                  <Link 
                    href="/about"
                    className="block p-3 rounded-lg hover:bg-dark-700/50 transition-colors text-gray-300 hover:text-white"
                  >
                    <div className="flex items-center space-x-3">
                      <i className="fas fa-info-circle text-teal-400"></i>
                      <span>About Us</span>
                    </div>
                  </Link>
                </div>
              </div>

              {/* Newsletter Signup */}
              <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">Stay Updated</h3>
                <p className="text-gray-300 text-sm mb-4">
                  Get the latest trading insights and market analysis delivered to your inbox.
                </p>
                <div className="space-y-3">
                  <input 
                    type="email" 
                    placeholder="Enter your email"
                    className="w-full bg-dark-700 border border-dark-600 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
                  />
                  <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg font-medium transition-colors">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}