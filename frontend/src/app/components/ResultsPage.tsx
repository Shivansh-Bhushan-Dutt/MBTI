import { useState } from 'react';
import { Brain, TrendingUp, Users, Briefcase, BookOpen, Star, Home, CheckCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TestResults } from '@/app/components/TestPage';
import { getMBTIData } from '@/app/data/mbti-types';

interface ResultsPageProps {
  results: TestResults;
  onRetakeTest: () => void;
  onGoToDashboard: () => void;
  onGoHome: () => void;
}

export function ResultsPage({ results, onRetakeTest, onGoToDashboard, onGoHome }: ResultsPageProps) {
  const [feedbackRating, setFeedbackRating] = useState<number | null>(null);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const mbtiData = getMBTIData(results.mbtiType);

  // Prepare chart data
  const chartData = [
    {
      name: 'E / I',
      fullName: 'Extraversion / Introversion',
      value: Math.abs(results.scores.EI),
      maxValue: 10,
      percentage: (Math.abs(results.scores.EI) / 10) * 100,
      label: results.scores.EI >= 0 ? 'Introversion' : 'Extraversion',
      color: results.scores.EI >= 0 ? '#ec4899' : '#f472b6'
    },
    {
      name: 'S / N',
      fullName: 'Sensing / Intuition',
      value: Math.abs(results.scores.SN),
      maxValue: 10,
      percentage: (Math.abs(results.scores.SN) / 10) * 100,
      label: results.scores.SN >= 0 ? 'Intuition' : 'Sensing',
      color: results.scores.SN >= 0 ? '#db2777' : '#f9a8d4'
    },
    {
      name: 'T / F',
      fullName: 'Thinking / Feeling',
      value: Math.abs(results.scores.TF),
      maxValue: 10,
      percentage: (Math.abs(results.scores.TF) / 10) * 100,
      label: results.scores.TF >= 0 ? 'Feeling' : 'Thinking',
      color: results.scores.TF >= 0 ? '#be185d' : '#fbcfe8'
    },
    {
      name: 'J / P',
      fullName: 'Judging / Perceiving',
      value: Math.abs(results.scores.JP),
      maxValue: 10,
      percentage: (Math.abs(results.scores.JP) / 10) * 100,
      label: results.scores.JP >= 0 ? 'Perceiving' : 'Judging',
      color: results.scores.JP >= 0 ? '#a855f7' : '#e879f9'
    }
  ];

  const handleFeedbackSubmit = () => {
    if (feedbackRating !== null) {
      // In a real app, this would send feedback to an API
      setFeedbackSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-pink-100 sticky top-0 z-50">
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
                onClick={onGoHome}
                className="px-4 py-2 text-gray-600 hover:text-pink-600 transition-colors flex items-center gap-2"
              >
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">Home</span>
              </button>
              <button
                onClick={onRetakeTest}
                className="px-4 py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-lg hover:shadow-lg transition-all"
              >
                Retake Test
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* Result Overview */}
        <section className="bg-gradient-to-br from-pink-500 via-rose-500 to-pink-600 rounded-3xl p-8 md:p-12 text-white shadow-xl">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6">
              <CheckCircle className="w-4 h-4" />
              <span className="text-sm">Assessment Complete</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight">
              {results.mbtiType}
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold mb-6 opacity-90">
              {mbtiData.title}
            </h2>
            <p className="text-lg md:text-xl max-w-3xl mx-auto opacity-90 leading-relaxed">
              {mbtiData.description}
            </p>
          </div>
        </section>

        {/* Personality Scores Chart */}
        <section className="bg-white rounded-2xl p-8 shadow-lg border border-pink-100">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-gray-800">Your Personality Profile</h3>
              <p className="text-gray-600">Breakdown of your personality dimensions</p>
            </div>
          </div>

          <div className="space-y-6">
            {chartData.map((dimension, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-semibold text-gray-800">{dimension.fullName}</div>
                    <div className="text-sm text-pink-600">{dimension.label}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-gray-800">{Math.round(dimension.percentage)}%</div>
                    <div className="text-sm text-gray-500">preference</div>
                  </div>
                </div>
                <div className="w-full h-8 bg-pink-50 rounded-lg overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-pink-500 to-rose-500 transition-all duration-1000 ease-out rounded-lg"
                    style={{ width: `${dimension.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-4 bg-pink-50 rounded-xl border border-pink-100">
            <p className="text-sm text-gray-600">
              <span className="font-medium text-pink-600">Note:</span> These percentages show your preference strength for each dimension. 
              A 60% Introversion means you have a moderate preference for Introversion over Extraversion.
            </p>
          </div>
        </section>

        {/* Strengths and Weaknesses */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section className="bg-white rounded-2xl p-8 shadow-lg border border-pink-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-500 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800">Strengths</h3>
            </div>
            <ul className="space-y-3">
              {mbtiData.strengths.map((strength, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-pink-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{strength}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white rounded-2xl p-8 shadow-lg border border-pink-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-pink-600 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800">Areas for Growth</h3>
            </div>
            <ul className="space-y-3">
              {mbtiData.weaknesses.map((weakness, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-5 h-5 border-2 border-pink-300 rounded-full flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{weakness}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Communication & Work Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section className="bg-white rounded-2xl p-8 shadow-lg border border-pink-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-500 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800">Communication Style</h3>
            </div>
            <ul className="space-y-3">
              {mbtiData.communicationStyle.map((style, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-pink-500 rounded-full flex-shrink-0 mt-2" />
                  <span className="text-gray-700">{style}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white rounded-2xl p-8 shadow-lg border border-pink-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-pink-600 rounded-lg flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800">Work Preferences</h3>
            </div>
            <ul className="space-y-3">
              {mbtiData.workPreferences.map((preference, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-pink-500 rounded-full flex-shrink-0 mt-2" />
                  <span className="text-gray-700">{preference}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Career Recommendations */}
        <section className="bg-white rounded-2xl p-8 shadow-lg border border-pink-100">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-gray-800">Career Recommendations</h3>
              <p className="text-gray-600">Careers that align with your personality type</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mbtiData.careers.map((career, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-pink-50 to-rose-50 p-6 rounded-xl border border-pink-100 hover:shadow-lg transition-all"
              >
                <h4 className="font-semibold text-lg text-gray-800 mb-3">{career.title}</h4>
                <p className="text-gray-600 text-sm mb-4">{career.description}</p>
                <div className="space-y-2">
                  <div className="text-xs font-medium text-pink-600 uppercase">Key Skills</div>
                  <div className="flex flex-wrap gap-2">
                    {career.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-3 py-1 bg-white text-pink-600 text-xs rounded-full border border-pink-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-gradient-to-br from-pink-50 to-white rounded-xl border border-pink-100">
              <div className="flex items-center gap-2 mb-4">
                <Briefcase className="w-5 h-5 text-pink-600" />
                <h4 className="font-semibold text-gray-800">Ideal Work Environment</h4>
              </div>
              <ul className="space-y-2">
                {mbtiData.workEnvironments.map((env, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-pink-500 flex-shrink-0 mt-0.5" />
                    <span>{env}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 bg-gradient-to-br from-pink-50 to-white rounded-xl border border-pink-100">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-pink-600" />
                <h4 className="font-semibold text-gray-800">Learning Style</h4>
              </div>
              <ul className="space-y-2">
                {mbtiData.learningStyle.map((style, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-pink-500 flex-shrink-0 mt-0.5" />
                    <span>{style}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Feedback Section */}
        <section className="bg-white rounded-2xl p-8 shadow-lg border border-pink-100">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-semibold text-gray-800 mb-2">How accurate was your result?</h3>
              <p className="text-gray-600">Your feedback helps us improve the assessment</p>
            </div>

            {!feedbackSubmitted ? (
              <div className="space-y-6">
                {/* Star Rating */}
                <div className="flex justify-center gap-2">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setFeedbackRating(rating)}
                      className="transition-all hover:scale-110"
                    >
                      <Star
                        className={`w-10 h-10 ${
                          feedbackRating && rating <= feedbackRating
                            ? 'fill-pink-500 text-pink-500'
                            : 'text-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <div className="text-center text-sm text-gray-600">
                  {feedbackRating === 1 && 'Not accurate at all'}
                  {feedbackRating === 2 && 'Somewhat inaccurate'}
                  {feedbackRating === 3 && 'Moderately accurate'}
                  {feedbackRating === 4 && 'Very accurate'}
                  {feedbackRating === 5 && 'Extremely accurate'}
                </div>

                {/* Optional Feedback */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Comments (Optional)
                  </label>
                  <textarea
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    className="w-full px-4 py-3 bg-pink-50 border border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none"
                    rows={4}
                    placeholder="Tell us more about your experience..."
                  />
                </div>

                <button
                  onClick={handleFeedbackSubmit}
                  disabled={feedbackRating === null}
                  className={`w-full py-3 rounded-xl font-medium transition-all ${
                    feedbackRating === null
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-pink-500 to-rose-500 text-white hover:shadow-lg hover:shadow-pink-200'
                  }`}
                >
                  Submit Feedback
                </button>
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-semibold text-gray-800 mb-2">Thank you for your feedback!</h4>
                <p className="text-gray-600">Your input helps us improve the MBTI assessment experience.</p>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Footer CTA */}
      <section className="bg-gradient-to-br from-pink-500 via-rose-500 to-pink-600 py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h3 className="text-3xl font-bold text-white mb-4">Ready to explore more?</h3>
          <p className="text-xl text-pink-100 mb-8">
            Save your results and track your personality journey over time
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={onGoToDashboard}
              className="px-8 py-3 bg-white text-pink-600 rounded-xl font-medium hover:shadow-2xl transition-all"
            >
              Go to Dashboard
            </button>
            <button
              onClick={onRetakeTest}
              className="px-8 py-3 bg-white/20 backdrop-blur-sm text-white rounded-xl font-medium hover:bg-white/30 transition-all"
            >
              Take Test Again
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
