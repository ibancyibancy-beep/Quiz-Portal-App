
export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number; // Index of options
  explanation: string;
}

export interface Quiz {
  id: string;
  title: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: number; // in minutes
  questions: Question[];
  image: string;
}

export interface QuizResult {
  quizId: string;
  quizTitle: string;
  score: number;
  totalQuestions: number;
  timeSpent: number;
  date: string;
  answers: Record<string, number>; // questionId -> selectedOptionIndex
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  stats: {
    quizzesTaken: number;
    averageScore: number;
    totalTimeSpent: number;
  };
}

export enum AppRoute {
  LANDING = '/',
  LOGIN = '/login',
  DASHBOARD = '/dashboard',
  QUIZ = '/quiz/:id',
  RESULTS = '/results',
  LEADERBOARD = '/leaderboard',
  ANALYTICS = '/analytics'
}
