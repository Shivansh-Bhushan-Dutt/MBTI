import { Brain, User, Calendar, TrendingUp, LogOut, Shield } from 'lucide-react';

interface DashboardPageProps {
  user: {
    name: string;
    email: string;
    id?: number;
  };
  testHistory?: Array<{
    id: number;
    date: string;
    mbtiType: string;
    title: string;
    accuracyRating: number;
  }>;
  onTakeTest: () => void;
  onViewResults: (testId: number) => void;
  onLogout: () => void;
  onGoToAdmin: () => void;
  isAdmin?: boolean;
}

export function DashboardPage({ 
  user, 
  testHistory,
  onTakeTest, 
  onViewResults, 
  onLogout, 
  onGoToAdmin, 
  isAdmin = false 
}: DashboardPageProps) {
  // Use provided test history or generate unique mock data based on user
  const userTestHistory = testHistory || generateUserTestHistory(user);
  const latestTest = userTestHistory[0];
  
  // Calculate user-specific stats
  const testsTaken = userTestHistory.length;
  const mbtiTypes = userTestHistory.map(t => t.mbtiType);
  const mostCommonType = getMostCommonType(mbtiTypes);
  const consistency = calculateConsistency(mbtiTypes);

  function generateUserTestHistory(user: { name: string; email: string }) {
    // Generate different data based on user email hash
    const seed = user.email.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const types = ['INTJ', 'INFP', 'ENFP', 'INFJ', 'ENTP', 'INTP', 'ENTJ', 'ISTJ'];
    const titles: Record<string, string> = {
      'INTJ': 'The Architect',
      'INFP': 'The Mediator',
      'ENFP': 'The Campaigner',
      'INFJ': 'The Advocate',
      'ENTP': 'The Debater',
      'INTP': 'The Logician',
      'ENTJ': 'The Commander',
      'ISTJ': 'The Logistician'
    };
    
    const userType = types[seed % types.length];
    const numTests = Math.min((seed % 5) + 1, 5); // 1-5 tests
    
    return Array.from({ length: numTests }, (_, i) => ({
      id: i + 1,
      date: new Date(Date.now() - i * 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      mbtiType: i === 0 ? userType : (Math.random() > 0.3 ? userType : types[(seed + i) % types.length]),
      title: titles[i === 0 ? userType : (Math.random() > 0.3 ? userType : types[(seed + i) % types.length])],
      accuracyRating: Math.floor(Math.random() * 2) + 4 // 4 or 5 stars
    }));
  }

  function getMostCommonType(types: string[]): string {
    if (types.length === 0) return 'N/A';
    const counts: Record<string, number> = {};
    types.forEach(type => counts[type] = (counts[type] || 0) + 1);
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
  }

  function calculateConsistency(types: string[]): number {
    if (types.length <= 1) return 100;
    const mostCommon = getMostCommonType(types);
    const matchCount = types.filter(t => t === mostCommon).length;
    return Math.round((matchCount / types.length) * 100);
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-pink-100">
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
            <div className="flex items-center gap-3">
              {isAdmin && (
                <button
                  onClick={onGoToAdmin}
                  className="flex items-center gap-2 px-4 py-2 text-pink-600 hover:bg-pink-50 rounded-lg transition-colors"
                >
                  <Shield className="w-4 h-4" />
                  <span className="hidden sm:inline">Admin Panel</span>
                </button>
              )}
              <button
                onClick={onLogout}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent mb-2">
            Welcome back, {user.name}!
          </h1>
          <p className="text-gray-600">Track your personality journey and insights</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-pink-100 sticky top-8">
              <div className="text-center mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-12 h-12 text-white" />
                </div>
                <h2 className="text-xl font-semibold text-gray-800">{user.name}</h2>
                <p className="text-gray-600 text-sm">{user.email}</p>
              </div>

              {latestTest && (
                <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-6 border border-pink-100 mb-6">
                  <div className="text-sm text-pink-600 font-medium mb-2">Latest Type</div>
                  <div className="text-3xl font-bold text-gray-800 mb-1">{latestTest.mbtiType}</div>
                  <div className="text-sm text-gray-600 mb-3">{latestTest.title}</div>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(latestTest.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                </div>
              )}

              <button
                onClick={onTakeTest}
                className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-pink-200 transition-all mb-3"
              >
                Take New Test
              </button>
              
              <button
                onClick={() => latestTest && onViewResults(latestTest.id)}
                className="w-full py-3 bg-pink-50 text-pink-600 rounded-xl font-medium hover:bg-pink-100 transition-colors"
              >
                View Latest Results
              </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-6 border border-pink-100 shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-500 rounded-lg flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-gray-800">{testsTaken}</div>
                </div>
                <div className="text-sm text-gray-600">Tests Taken</div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-pink-100 shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-pink-600 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-gray-800">{consistency}%</div>
                </div>
                <div className="text-sm text-gray-600">Consistency</div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-pink-100 shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-pink-600 to-rose-600 rounded-lg flex items-center justify-center">
                    <Brain className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-gray-800">{mostCommonType}</div>
                </div>
                <div className="text-sm text-gray-600">Most Common</div>
              </div>
            </div>

            {/* Test History */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-pink-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-semibold text-gray-800">Test History</h3>
                <button
                  onClick={onTakeTest}
                  className="text-pink-600 hover:text-pink-700 text-sm font-medium transition-colors"
                >
                  Take Another Test
                </button>
              </div>

              <div className="space-y-4">
                {userTestHistory.map((test) => (
                  <div
                    key={test.id}
                    className="flex items-center justify-between p-4 bg-gradient-to-br from-pink-50 to-white rounded-xl border border-pink-100 hover:shadow-md transition-all cursor-pointer"
                    onClick={() => onViewResults(test.id)}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl flex items-center justify-center">
                        <span className="text-white font-bold text-lg">{test.mbtiType}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">{test.title}</h4>
                        <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                          <Calendar className="w-4 h-4" />
                          <span>
                            {new Date(test.date).toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric', 
                              year: 'numeric' 
                            })}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className={`w-4 h-4 ${
                              i < test.accuracyRating ? 'fill-pink-500 text-pink-500' : 'text-gray-300'
                            }`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <button className="text-pink-600 hover:text-pink-700 text-sm font-medium">
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Personality Stability Indicator */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-pink-100">
              <h3 className="text-2xl font-semibold text-gray-800 mb-6">Personality Stability</h3>
              <p className="text-gray-600 mb-6">
                Your personality has remained {consistency >= 80 ? 'highly' : consistency >= 60 ? 'moderately' : 'somewhat'} consistent across tests, showing {consistency >= 80 ? 'strong' : 'good'} alignment with the {mostCommonType} type.
              </p>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Extraversion / Introversion</span>
                    <span className="text-sm text-pink-600">Stable</span>
                  </div>
                  <div className="w-full h-2 bg-pink-100 rounded-full">
                    <div className="h-full bg-gradient-to-r from-pink-500 to-rose-500 rounded-full" style={{ width: '85%' }} />
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Sensing / Intuition</span>
                    <span className="text-sm text-pink-600">Very Stable</span>
                  </div>
                  <div className="w-full h-2 bg-pink-100 rounded-full">
                    <div className="h-full bg-gradient-to-r from-pink-500 to-rose-500 rounded-full" style={{ width: '92%' }} />
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Thinking / Feeling</span>
                    <span className="text-sm text-pink-600">Stable</span>
                  </div>
                  <div className="w-full h-2 bg-pink-100 rounded-full">
                    <div className="h-full bg-gradient-to-r from-pink-500 to-rose-500 rounded-full" style={{ width: '88%' }} />
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Judging / Perceiving</span>
                    <span className="text-sm text-pink-600">Moderately Stable</span>
                  </div>
                  <div className="w-full h-2 bg-pink-100 rounded-full">
                    <div className="h-full bg-gradient-to-r from-pink-500 to-rose-500 rounded-full" style={{ width: '75%' }} />
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-pink-50 rounded-xl border border-pink-100">
                <p className="text-sm text-gray-600">
                  <span className="font-medium text-pink-600">Note:</span> Personality stability indicates how consistent your results are across multiple tests. High stability suggests a strong, well-defined personality type.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
