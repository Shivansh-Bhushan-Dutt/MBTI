import { Brain, TrendingUp, Users, BarChart3, CheckCircle, Sparkles } from 'lucide-react';

interface LandingPageProps {
  onStartTest: () => void;
  onLogin: () => void;
  onRegister: () => void;
}

export function LandingPage({ onStartTest, onLogin, onRegister }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-pink-100 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-500 rounded-lg flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <span className="font-semibold text-xl bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                MBTI Pro
              </span>
            </div>
            <div className="flex gap-3">
              <button
                onClick={onLogin}
                className="px-6 py-2 text-pink-600 hover:bg-pink-50 rounded-lg transition-colors"
              >
                Login
              </button>
              <button
                onClick={onRegister}
                className="px-6 py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-lg hover:shadow-lg hover:shadow-pink-200 transition-all"
              >
                Register
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-pink-100 text-pink-700 rounded-full mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm">Scientifically Inspired Assessment</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-pink-600 via-rose-600 to-pink-700 bg-clip-text text-transparent">
              Discover Your Personality Type
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              Take a scientifically inspired MBTI assessment and understand yourself better. 
              Unlock insights about your strengths, career paths, and communication style.
            </p>
            <button
              onClick={onStartTest}
              className="px-10 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl text-lg font-medium hover:shadow-xl hover:shadow-pink-200 hover:scale-105 transition-all duration-300"
            >
              Start Your Test
            </button>
            <p className="mt-4 text-sm text-gray-500">Free • Takes 10-15 minutes • Get instant results</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                100+
              </div>
              <div className="text-gray-600 mt-2">Tests Completed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                16
              </div>
              <div className="text-gray-600 mt-2">Personality Types</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                97%
              </div>
              <div className="text-gray-600 mt-2">Accuracy Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* MBTI Traits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
              Understanding MBTI
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              MBTI measures four key dimensions of personality that shape how you interact with the world
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Extraversion vs Introversion',
                short: 'E / I',
                description: 'Where you focus your attention and get your energy',
                icon: Users,
                gradient: 'from-pink-500 to-rose-500'
              },
              {
                title: 'Sensing vs Intuition',
                short: 'S / N',
                description: 'How you take in information and perceive the world',
                icon: Brain,
                gradient: 'from-rose-500 to-pink-600'
              },
              {
                title: 'Thinking vs Feeling',
                short: 'T / F',
                description: 'How you make decisions and process information',
                icon: TrendingUp,
                gradient: 'from-pink-600 to-rose-600'
              },
              {
                title: 'Judging vs Perceiving',
                short: 'J / P',
                description: 'How you approach structure and organization',
                icon: BarChart3,
                gradient: 'from-rose-600 to-pink-700'
              }
            ].map((trait, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-pink-50 to-rose-50 p-6 rounded-2xl border border-pink-100 hover:shadow-lg hover:shadow-pink-100 transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${trait.gradient} rounded-xl flex items-center justify-center mb-4`}>
                  <trait.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-sm font-semibold text-pink-600 mb-2">{trait.short}</div>
                <h3 className="font-semibold text-gray-800 mb-2">{trait.title}</h3>
                <p className="text-sm text-gray-600">{trait.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-pink-50 to-rose-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
              How It Works
            </h2>
            <p className="text-gray-600 text-lg">Three simple steps to discover your personality type</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Answer Questions',
                description: 'Complete a series of carefully designed questions about your preferences and behaviors',
                icon: CheckCircle
              },
              {
                step: '02',
                title: 'Get Your Type',
                description: 'Receive your unique 4-letter MBTI personality type with detailed analysis',
                icon: Brain
              },
              {
                step: '03',
                title: 'Explore Insights',
                description: 'Discover career recommendations, strengths, and areas for personal growth',
                icon: Sparkles
              }
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-white p-8 rounded-2xl border border-pink-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-5xl font-bold text-pink-100 mb-4">{item.step}</div>
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl flex items-center justify-center mb-4 -mt-8">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-800">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-pink-300 to-rose-300" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
              Why Take the MBTI Test?
            </h2>
            <p className="text-gray-600 text-lg">Unlock valuable insights for your personal and professional life</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Career Guidance',
                description: 'Discover careers that align with your personality type and natural strengths',
                benefits: [
                  'Find your ideal career path',
                  'Understand work preferences',
                  'Improve job satisfaction',
                  'Make informed career decisions'
                ],
                icon: TrendingUp,
                color: 'from-pink-500 to-rose-500'
              },
              {
                title: 'Self-Understanding',
                description: 'Gain deep insights into your behaviors, motivations, and thought patterns',
                benefits: [
                  'Know your strengths',
                  'Understand your weaknesses',
                  'Improve decision-making',
                  'Enhance self-awareness'
                ],
                icon: Brain,
                color: 'from-rose-500 to-pink-600'
              },
              {
                title: 'Better Relationships',
                description: 'Improve communication and understanding in personal and professional relationships',
                benefits: [
                  'Communicate effectively',
                  'Build stronger teams',
                  'Resolve conflicts better',
                  'Appreciate differences'
                ],
                icon: Users,
                color: 'from-pink-600 to-rose-600'
              }
            ].map((benefit, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-pink-50 to-white p-8 rounded-2xl border border-pink-100 hover:shadow-lg hover:shadow-pink-100 transition-all"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${benefit.color} rounded-xl flex items-center justify-center mb-6`}>
                  <benefit.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{benefit.title}</h3>
                <p className="text-gray-600 mb-6">{benefit.description}</p>
                <ul className="space-y-3">
                  {benefit.benefits.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle className="w-4 h-4 text-pink-500 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-pink-500 via-rose-500 to-pink-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Discover Your True Self?
          </h2>
          <p className="text-xl text-pink-100 mb-10">
            Join thousands of people who have gained valuable insights into their personality
          </p>
          <button
            onClick={onStartTest}
            className="px-10 py-4 bg-white text-pink-600 rounded-xl text-lg font-medium hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            Start Free Test Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-rose-500 rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <span className="font-semibold text-white">MBTI Pro</span>
              </div>
              <p className="text-sm text-gray-400">
                Helping people understand themselves better through personality assessment.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-pink-400 transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">How it works</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-pink-400 transition-colors">About</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-pink-400 transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>© 2026 MBTI Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
