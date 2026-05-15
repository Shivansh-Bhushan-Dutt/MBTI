import { useState } from 'react';
import { Brain, ArrowRight, ArrowLeft } from 'lucide-react';
import { questions, Question } from '@/app/data/questions';

interface TestPageProps {
  onComplete: (results: TestResults) => void;
  onCancel: () => void;
}

export interface TestResults {
  answers: Record<number, number>;
  mbtiType: string;
  scores: {
    EI: number; // negative = E, positive = I
    SN: number; // negative = S, positive = N
    TF: number; // negative = T, positive = F
    JP: number; // negative = J, positive = P
  };
}

export function TestPage({ onComplete, onCancel }: TestPageProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  const handleAnswerSelect = (value: number) => {
    setSelectedAnswer(value);
  };

  const handleNext = () => {
    if (selectedAnswer !== null) {
      setAnswers({ ...answers, [currentQuestion.id]: selectedAnswer });
      
      if (isLastQuestion) {
        // Calculate results
        const newAnswers = { ...answers, [currentQuestion.id]: selectedAnswer };
        const results = calculateResults(newAnswers);
        onComplete(results);
      } else {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedAnswer(null);
      }
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      const previousAnswer = answers[questions[currentQuestionIndex - 1].id];
      setSelectedAnswer(previousAnswer || null);
    }
  };

  const calculateResults = (finalAnswers: Record<number, number>): TestResults => {
    const scores = { EI: 0, SN: 0, TF: 0, JP: 0 };

    questions.forEach((question) => {
      const answer = finalAnswers[question.id];
      if (answer !== undefined) {
        // Convert 1-5 scale to -2 to +2
        const score = answer - 3; // 1→-2, 2→-1, 3→0, 4→+1, 5→+2
        scores[question.dimension] += score;
      }
    });

    // Determine MBTI type
    const type = [
      scores.EI >= 0 ? 'I' : 'E',
      scores.SN >= 0 ? 'N' : 'S',
      scores.TF >= 0 ? 'F' : 'T',
      scores.JP >= 0 ? 'P' : 'J'
    ].join('');

    return {
      answers: finalAnswers,
      mbtiType: type,
      scores
    };
  };

  const getDimensionLabel = (dimension: string) => {
    const labels = {
      EI: 'Extraversion / Introversion',
      SN: 'Sensing / Intuition',
      TF: 'Thinking / Feeling',
      JP: 'Judging / Perceiving'
    };
    return labels[dimension as keyof typeof labels];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-pink-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-500 rounded-lg flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <span className="font-semibold text-xl bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                MBTI Pro
              </span>
            </div>
            <button
              onClick={onCancel}
              className="text-gray-600 hover:text-pink-600 transition-colors"
            >
              Exit Test
            </button>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white border-b border-pink-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">
              Question {currentQuestionIndex + 1} of {questions.length}
            </span>
            <span className="text-sm font-medium text-pink-600">
              {Math.round(progress)}% Complete
            </span>
          </div>
          <div className="w-full h-2 bg-pink-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-pink-500 to-rose-500 transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-xl shadow-pink-100 border border-pink-100 overflow-hidden">
          {/* Dimension Indicator */}
          <div className="bg-gradient-to-r from-pink-50 to-rose-50 px-8 py-4 border-b border-pink-100">
            <div className="text-xs font-medium text-pink-600 uppercase tracking-wide">
              {getDimensionLabel(currentQuestion.dimension)}
            </div>
          </div>

          {/* Question */}
          <div className="p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-8">
              {currentQuestion.text}
            </h2>

            {/* Answer Options */}
            <div className="space-y-4">
              {currentQuestion.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(option.value)}
                  className={`w-full p-6 rounded-xl border-2 text-left transition-all duration-200 ${
                    selectedAnswer === option.value
                      ? 'border-pink-500 bg-gradient-to-r from-pink-50 to-rose-50 shadow-md'
                      : 'border-pink-100 bg-white hover:border-pink-300 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                        selectedAnswer === option.value
                          ? 'border-pink-500 bg-pink-500'
                          : 'border-gray-300'
                      }`}
                    >
                      {selectedAnswer === option.value && (
                        <div className="w-3 h-3 bg-white rounded-full" />
                      )}
                    </div>
                    <span className="text-lg text-gray-700">{option.text}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="bg-gradient-to-r from-pink-50 to-rose-50 px-8 py-6 flex justify-between items-center">
            <button
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all ${
                currentQuestionIndex === 0
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-pink-600 hover:bg-white hover:shadow-sm'
              }`}
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Previous</span>
            </button>

            <button
              onClick={handleNext}
              disabled={selectedAnswer === null}
              className={`flex items-center gap-2 px-8 py-3 rounded-lg font-medium transition-all ${
                selectedAnswer === null
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-pink-500 to-rose-500 text-white hover:shadow-lg hover:shadow-pink-200 hover:scale-105'
              }`}
            >
              <span>{isLastQuestion ? 'See Results' : 'Next'}</span>
              {!isLastQuestion && <ArrowRight className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Help Text */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Choose the answer that best describes you. There are no right or wrong answers.
        </p>
      </main>
    </div>
  );
}
