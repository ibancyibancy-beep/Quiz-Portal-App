
import { Quiz } from './types';

export const MOCK_QUIZZES: Quiz[] = [
  {
    id: '1',
    title: 'Modern Web Development with React',
    category: 'Technology',
    difficulty: 'Intermediate',
    duration: 15,
    image: 'https://picsum.photos/seed/react/600/400',
    questions: [
      {
        id: 'q1',
        text: 'What is the primary purpose of React Hooks?',
        options: ['To manage state in functional components', 'To replace classes entirely', 'To handle browser history', 'To style components'],
        correctAnswer: 0,
        explanation: 'Hooks allow functional components to have state and side effects, which was previously only possible in class components.'
      },
      {
        id: 'q2',
        text: 'Which Hook is used for side effects?',
        options: ['useState', 'useContext', 'useEffect', 'useReducer'],
        correctAnswer: 2,
        explanation: 'useEffect is the standard Hook for performing side effects like data fetching or manual DOM manipulations.'
      }
    ]
  },
  {
    id: '2',
    title: 'Data Science Fundamentals',
    category: 'Science',
    difficulty: 'Beginner',
    duration: 10,
    image: 'https://picsum.photos/seed/ds/600/400',
    questions: []
  },
  {
    id: '3',
    title: 'World History: The Renaissance',
    category: 'History',
    difficulty: 'Advanced',
    duration: 20,
    image: 'https://picsum.photos/seed/history/600/400',
    questions: []
  }
];

export const CATEGORIES = ['Technology', 'Science', 'History', 'Math', 'Language', 'Art'];
