import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

function createMissingSupabaseClient(reason: string) {
  const response = {
    data: null,
    error: new Error(reason),
    count: 0,
  };

  const chain: Record<string, unknown> = {
    select: () => chain,
    insert: () => chain,
    update: () => chain,
    delete: () => chain,
    eq: () => chain,
    order: () => chain,
    single: () => chain,
    then: (resolve: (value: typeof response) => unknown, reject: (reason: unknown) => unknown) => Promise.resolve(response).then(resolve, reject),
    catch: (reject: (reason: unknown) => unknown) => Promise.resolve(response).catch(reject),
  };

  return {
    from: () => chain,
  };
}

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : createMissingSupabaseClient('Supabase environment variables are missing') as ReturnType<typeof createClient>;

// Database types
export interface User {
  id: number;
  email: string;
  name: string;
  password: string;
  is_admin: boolean;
  created_at: string;
}

export interface Question {
  id: number;
  text: string;
  dimension: 'EI' | 'SN' | 'TF' | 'JP';
  weight: number;
  is_active: boolean;
  created_at: string;
}

export interface TestResult {
  id: number;
  user_id: number;
  mbti_type: string;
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
  answers: Record<string, number>;
  completed_at: string;
}

export interface Feedback {
  id: number;
  user_id: number;
  test_result_id: number | null;
  rating: number;
  comment: string;
  created_at: string;
}
