import { supabase } from '../../lib/supabase';

export interface User {
  id: number;
  name: string;
  email: string;
  isAdmin?: boolean;
}

export interface TestAnswer {
  questionId: number;
  dimension: 'EI' | 'SN' | 'TF' | 'JP';
  value: number;
}

export interface TestResult {
  id: number;
  userId: number;
  mbtiType: string;
  scores: {
    E: number;
    I: number;
    S: number;
    N: number;
    T: number;
    F: number;
    J: number;
    P: number;
  };
  answers: TestAnswer[];
  completedAt: string;
}

export interface Question {
  id: number;
  text: string;
  dimension: 'EI' | 'SN' | 'TF' | 'JP';
  weight: number;
  is_active: boolean;
}

// Auth API
export const authAPI = {
  register: async (name: string, email: string, password: string) => {
    const { data, error } = await supabase
      .from('users')
      .insert([{ name, email, password, is_admin: false }])
      .select()
      .single();

    if (error) {
      throw new Error(
        error.message.includes('Supabase environment variables are missing')
          ? error.message
          : 'Registration failed: ' + error.message,
      );
    }
    return { user: data };
  },

  login: async (email: string, password: string) => {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .eq('password', password)
      .single();

    if (error) {
      throw new Error(
        error.message.includes('Supabase environment variables are missing')
          ? error.message
          : 'Invalid credentials',
      );
    }
    return { user: { ...data, isAdmin: data.is_admin } };
  },
};

// Questions API
export const questionsAPI = {
  getAll: async () => {
    const { data, error } = await supabase
      .from('questions')
      .select('*')
      .eq('is_active', true)
      .order('id');

    if (error) throw error;
    return data;
  },

  getAllForAdmin: async () => {
    const { data, error } = await supabase
      .from('questions')
      .select('*')
      .order('id');

    if (error) throw error;
    return data;
  },

  create: async (question: Omit<Question, 'id'>) => {
    const { data, error } = await supabase
      .from('questions')
      .insert([question])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  update: async (id: number, updates: Partial<Question>) => {
    const { data, error } = await supabase
      .from('questions')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  delete: async (id: number) => {
    const { error } = await supabase
      .from('questions')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },
};

// Test API
export const testAPI = {
  submit: async (userId: number, answers: TestAnswer[]) => {
    // Calculate MBTI scores
    const scores = {
      E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0
    };

    answers.forEach(answer => {
      if (answer.dimension === 'EI') {
        if (answer.value > 0) scores.E += Math.abs(answer.value);
        else scores.I += Math.abs(answer.value);
      } else if (answer.dimension === 'SN') {
        if (answer.value > 0) scores.S += Math.abs(answer.value);
        else scores.N += Math.abs(answer.value);
      } else if (answer.dimension === 'TF') {
        if (answer.value > 0) scores.T += Math.abs(answer.value);
        else scores.F += Math.abs(answer.value);
      } else if (answer.dimension === 'JP') {
        if (answer.value > 0) scores.J += Math.abs(answer.value);
        else scores.P += Math.abs(answer.value);
      }
    });

    const mbtiType = 
      (scores.E > scores.I ? 'E' : 'I') +
      (scores.S > scores.N ? 'S' : 'N') +
      (scores.T > scores.F ? 'T' : 'F') +
      (scores.J > scores.P ? 'J' : 'P');

    const { data, error } = await supabase
      .from('test_results')
      .insert([{
        user_id: userId,
        mbti_type: mbtiType,
        scores,
        answers: JSON.stringify(answers)
      }])
      .select()
      .single();

    if (error) throw error;
    return { result: { ...data, mbtiType, scores } };
  },

  getHistory: async (userId: number) => {
    const { data, error } = await supabase
      .from('test_results')
      .select('*')
      .eq('user_id', userId)
      .order('completed_at', { ascending: false });

    if (error) throw error;
    return { history: data };
  },

  getResult: async (testId: number) => {
    const { data, error } = await supabase
      .from('test_results')
      .select('*')
      .eq('id', testId)
      .single();

    if (error) throw error;
    return { result: data };
  },
};

// Admin API
export const adminAPI = {
  getUsers: async () => {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return { users: data };
  },

  getStats: async () => {
    const [usersRes, testsRes, questionsRes, feedbackRes] = await Promise.all([
      supabase.from('users').select('*', { count: 'exact', head: true }),
      supabase.from('test_results').select('*', { count: 'exact', head: true }),
      supabase.from('questions').select('*', { count: 'exact', head: true }),
      supabase.from('feedback').select('*', { count: 'exact', head: true }),
    ]);

    return {
      stats: {
        totalUsers: usersRes.count || 0,
        totalTests: testsRes.count || 0,
        totalQuestions: questionsRes.count || 0,
        totalFeedback: feedbackRes.count || 0,
      }
    };
  },

  getFeedback: async () => {
    const { data, error } = await supabase
      .from('feedback')
      .select(`
        *,
        users (
          name,
          email
        )
      `)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return { feedback: data };
  },
};

// Feedback API
export const feedbackAPI = {
  submit: async (userId: number, rating: number, comment: string, testResultId?: number) => {
    const { data, error } = await supabase
      .from('feedback')
      .insert([{
        user_id: userId,
        test_result_id: testResultId || null,
        rating,
        comment
      }])
      .select()
      .single();

    if (error) throw error;
    return { feedback: data };
  },
};
