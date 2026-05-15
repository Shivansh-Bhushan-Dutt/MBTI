import { useState } from 'react';
import { Brain, Users, FileText, TrendingUp, Star, Edit, Trash2, Plus, ArrowLeft, BarChart3, X } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface AdminPanelProps {
  onBack: () => void;
}

interface Question {
  id: number;
  text: string;
  dimension: 'EI' | 'SN' | 'TF' | 'JP';
  weight: number;
  active: boolean;
}

// Mock data
const statsData = {
  totalUsers: 114,
  totalTests: 167,
  averageAccuracy: 4.2,
  activeUsers: 40
};

const mbtiDistribution = [
  { type: 'INTJ', count: 24, percentage: 9.8 },
  { type: 'INFP', count: 20, percentage: 8.9 },
  { type: 'ENFP', count: 18, percentage: 8.6 },
  { type: 'INFJ', count: 15, percentage: 8.2 },
  { type: 'ENTP', count: 13, percentage: 7.9 },
  { type: 'INTP', count: 12, percentage: 7.5 },
  { type: 'ENTJ', count: 11, percentage: 7.2 },
  { type: 'ISTJ', count: 10, percentage: 6.8 },
  { type: 'ISFJ', count: 9, percentage: 6.5 },
  { type: 'ESTJ', count: 8, percentage: 6.1 },
  { type: 'ESFJ', count: 7, percentage: 5.8 },
  { type: 'ISTP', count: 6, percentage: 5.4 },
  { type: 'ISFP', count: 5, percentage: 5.1 },
  { type: 'ESTP', count: 4, percentage: 4.7 },
  { type: 'ESFP', count: 3, percentage: 4.4 },
  { type: 'ENFJ', count: 2, percentage: 4.0 }
];

const mockQuestionsInitial = [
  { id: 1, text: 'At a party, you would rather:', dimension: 'EI' as const, weight: 1, active: true },
  { id: 2, text: 'After a long day, you feel recharged by:', dimension: 'EI' as const, weight: 1, active: true },
  { id: 3, text: 'You tend to focus more on:', dimension: 'SN' as const, weight: 1, active: true },
  { id: 4, text: 'When making decisions, you prioritize:', dimension: 'TF' as const, weight: 2, active: true },
  { id: 5, text: 'You prefer to:', dimension: 'JP' as const, weight: 1, active: true }
];

const mockFeedback = [
  { id: 1, rating: 5, comment: 'Extremely accurate! I felt seen.', type: 'INTJ', date: '2026-01-23' },
  { id: 2, rating: 4, comment: 'Very good assessment overall.', type: 'ENFP', date: '2026-01-22' },
  { id: 3, rating: 5, comment: 'This helped me understand myself better.', type: 'INFJ', date: '2026-01-22' },
  { id: 4, rating: 3, comment: 'Some parts were accurate, others not so much.', type: 'ESTP', date: '2026-01-21' },
  { id: 5, rating: 4, comment: 'Good insights into my personality.', type: 'ISFP', date: '2026-01-20' }
];

const COLORS = ['#ec4899', '#f472b6', '#db2777', '#be185d', '#a855f7', '#e879f9', '#f9a8d4', '#fce7f3'];

export function AdminPanel({ onBack }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'questions' | 'feedback'>('overview');
  const [questions, setQuestions] = useState<Question[]>(mockQuestionsInitial);
  const [showQuestionModal, setShowQuestionModal] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [questionForm, setQuestionForm] = useState({
    text: '',
    dimension: 'EI' as 'EI' | 'SN' | 'TF' | 'JP',
    weight: 1,
    active: true
  });

  const handleAddQuestion = () => {
    setQuestionForm({ text: '', dimension: 'EI', weight: 1, active: true });
    setEditingQuestion(null);
    setShowQuestionModal(true);
  };

  const handleEditQuestion = (question: Question) => {
    setQuestionForm({
      text: question.text,
      dimension: question.dimension,
      weight: question.weight,
      active: question.active
    });
    setEditingQuestion(question);
    setShowQuestionModal(true);
  };

  const handleSaveQuestion = () => {
    if (!questionForm.text.trim()) return;

    if (editingQuestion) {
      setQuestions(questions.map(q => 
        q.id === editingQuestion.id 
          ? { ...editingQuestion, ...questionForm }
          : q
      ));
    } else {
      const newQuestion: Question = {
        id: Math.max(...questions.map(q => q.id), 0) + 1,
        ...questionForm
      };
      setQuestions([...questions, newQuestion]);
    }
    setShowQuestionModal(false);
  };

  const handleDeleteQuestion = (id: number) => {
    if (confirm('Are you sure you want to delete this question?')) {
      setQuestions(questions.filter(q => q.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-pink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className="flex items-center gap-2 text-pink-600 hover:text-pink-700 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back</span>
              </button>
              <div className="h-6 w-px bg-pink-200" />
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-500 rounded-lg flex items-center justify-center">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <span className="font-semibold text-xl bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                  Admin Panel
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-pink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-4 font-medium border-b-2 transition-colors ${
                activeTab === 'overview'
                  ? 'border-pink-500 text-pink-600'
                  : 'border-transparent text-gray-600 hover:text-pink-600'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('questions')}
              className={`px-4 py-4 font-medium border-b-2 transition-colors ${
                activeTab === 'questions'
                  ? 'border-pink-500 text-pink-600'
                  : 'border-transparent text-gray-600 hover:text-pink-600'
              }`}
            >
              Questions
            </button>
            <button
              onClick={() => setActiveTab('feedback')}
              className={`px-4 py-4 font-medium border-b-2 transition-colors ${
                activeTab === 'feedback'
                  ? 'border-pink-500 text-pink-600'
                  : 'border-transparent text-gray-600 hover:text-pink-600'
              }`}
            >
              Feedback
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-lg border border-pink-100">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-gray-800">{statsData.totalUsers.toLocaleString()}</div>
                </div>
                <div className="text-sm text-gray-600">Total Users</div>
                <div className="mt-2 text-xs text-green-600">+12% from last month</div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg border border-pink-100">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-pink-600 rounded-xl flex items-center justify-center">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-gray-800">{statsData.totalTests.toLocaleString()}</div>
                </div>
                <div className="text-sm text-gray-600">Tests Completed</div>
                <div className="mt-2 text-xs text-green-600">+8% from last month</div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg border border-pink-100">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-600 to-rose-600 rounded-xl flex items-center justify-center">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-gray-800">{statsData.averageAccuracy}</div>
                </div>
                <div className="text-sm text-gray-600">Average Rating</div>
                <div className="mt-2 text-xs text-gray-500">out of 5.0</div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg border border-pink-100">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-rose-600 to-pink-700 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-gray-800">{statsData.activeUsers.toLocaleString()}</div>
                </div>
                <div className="text-sm text-gray-600">Active Users</div>
                <div className="mt-2 text-xs text-green-600">+15% from last month</div>
              </div>
            </div>

            {/* MBTI Distribution Chart */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-pink-100">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800">MBTI Type Distribution</h3>
                  <p className="text-gray-600">Breakdown of personality types across all users</p>
                </div>
              </div>

              <div className="h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mbtiDistribution}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#fce7f3" />
                    <XAxis dataKey="type" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #fce7f3',
                        borderRadius: '8px'
                      }}
                    />
                    <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                      {mbtiDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                {mbtiDistribution.slice(0, 4).map((item, index) => (
                  <div key={index} className="p-4 bg-gradient-to-br from-pink-50 to-white rounded-xl border border-pink-100">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                      <span className="font-semibold text-gray-800">{item.type}</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-800">{item.count.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">{item.percentage}% of total</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'questions' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-semibold text-gray-800">Question Management</h2>
                <p className="text-gray-600">Add, edit, or remove test questions</p>
              </div>
              <button 
                onClick={handleAddQuestion}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl font-medium hover:shadow-lg transition-all">
                <Plus className="w-5 h-5" />
                Add Question
              </button>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border border-pink-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-pink-50 to-rose-50 border-b border-pink-100">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">ID</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Question</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Dimension</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Weight</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Status</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-pink-100">
                    {questions.map((question) => (
                      <tr key={question.id} className="hover:bg-pink-50 transition-colors">
                        <td className="px-6 py-4 text-sm text-gray-600">{question.id}</td>
                        <td className="px-6 py-4 text-sm text-gray-800 max-w-md">{question.text}</td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-xs font-medium">
                            {question.dimension}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">+{question.weight}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            question.active
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-600'
                          }`}>
                            {question.active ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => handleEditQuestion(question)}
                              className="p-2 text-pink-600 hover:bg-pink-50 rounded-lg transition-colors">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleDeleteQuestion(question.id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-pink-100">
              <h3 className="font-semibold text-gray-800 mb-3">Question Guidelines</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-pink-500 rounded-full mt-2" />
                  <span>Questions should be clear and unambiguous</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-pink-500 rounded-full mt-2" />
                  <span>Each question must map to one of the four MBTI dimensions (EI, SN, TF, JP)</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-pink-500 rounded-full mt-2" />
                  <span>Weight indicates the importance of the question (+1 = normal, +2 = high importance)</span>
                </li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'feedback' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-gray-800">User Feedback</h2>
              <p className="text-gray-600">Review accuracy ratings and user comments</p>
            </div>

            {/* Feedback Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-lg border border-pink-100">
                <div className="text-sm text-gray-600 mb-2">Average Accuracy Score</div>
                <div className="text-4xl font-bold text-gray-800 mb-2">{statsData.averageAccuracy}</div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(statsData.averageAccuracy)
                          ? 'fill-pink-500 text-pink-500'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg border border-pink-100">
                <div className="text-sm text-gray-600 mb-2">Total Feedback Received</div>
                <div className="text-4xl font-bold text-gray-800">92</div>
                <div className="text-sm text-green-600 mt-2">+18% this month</div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg border border-pink-100">
                <div className="text-sm text-gray-600 mb-2">5-Star Ratings</div>
                <div className="text-4xl font-bold text-gray-800">72</div>
                <div className="text-sm text-gray-600 mt-2">57% of all feedback</div>
              </div>
            </div>

            {/* Feedback List */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-pink-100">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">Recent Feedback</h3>
              <div className="space-y-4">
                {mockFeedback.map((feedback) => (
                  <div
                    key={feedback.id}
                    className="p-6 bg-gradient-to-br from-pink-50 to-white rounded-xl border border-pink-100"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="px-3 py-1 bg-white border border-pink-200 rounded-lg">
                          <span className="font-semibold text-pink-600">{feedback.type}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < feedback.rating ? 'fill-pink-500 text-pink-500' : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <span className="text-sm text-gray-500">
                        {new Date(feedback.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </span>
                    </div>
                    {feedback.comment && (
                      <p className="text-gray-700 italic">"{feedback.comment}"</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Question Modal */}
      {showQuestionModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold text-gray-800">
                {editingQuestion ? 'Edit Question' : 'Add New Question'}
              </h2>
              <button
                onClick={() => setShowQuestionModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Question Text
                </label>
                <textarea
                  value={questionForm.text}
                  onChange={(e) => setQuestionForm({ ...questionForm, text: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500"
                  rows={3}
                  placeholder="Enter your question..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    MBTI Dimension
                  </label>
                  <select
                    value={questionForm.dimension}
                    onChange={(e) => setQuestionForm({ ...questionForm, dimension: e.target.value as any })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500"
                  >
                    <option value="EI">EI (Extraversion vs Introversion)</option>
                    <option value="SN">SN (Sensing vs Intuition)</option>
                    <option value="TF">TF (Thinking vs Feeling)</option>
                    <option value="JP">JP (Judging vs Perceiving)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Weight
                  </label>
                  <select
                    value={questionForm.weight}
                    onChange={(e) => setQuestionForm({ ...questionForm, weight: Number(e.target.value) })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500"
                  >
                    <option value={1}>+1 (Normal)</option>
                    <option value={2}>+2 (High Importance)</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="active"
                  checked={questionForm.active}
                  onChange={(e) => setQuestionForm({ ...questionForm, active: e.target.checked })}
                  className="w-5 h-5 text-pink-500 border-gray-300 rounded focus:ring-pink-500"
                />
                <label htmlFor="active" className="text-sm text-gray-700">
                  Question is active
                </label>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleSaveQuestion}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl font-medium hover:shadow-lg transition-all"
                >
                  {editingQuestion ? 'Update Question' : 'Add Question'}
                </button>
                <button
                  onClick={() => setShowQuestionModal(false)}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
