import { Review } from '../types/review';

export const reviews: Review[] = [
  {
    id: '1',
    author: 'Алексей',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
    rating: 4,
    date: 'Март 2026',
    text: 'Отличная компания для роста. Хорошие задачи, адекватное руководство. Есть возможность работать удалённо. Из минусов — бюрократия и долгие согласования.',
  },
  {
    id: '2',
    author: 'Мария',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face',
    rating: 5,
    date: 'Февраль 2026',
    text: 'Работаю уже 2 года и очень довольна. Крутые коллеги, интересные проекты. Зарплата выше рынка. Рекомендую!',
  },
  {
    id: '3',
    author: 'Дмитрий',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop&crop=face',
    rating: 3,
    date: 'Январь 2026',
    text: 'Неплохая компания, но много бюрократии. Процессы согласования занимают много времени. Зарплата вовремя, но индексация раз в год.',
  },
  {
    id: '4',
    author: 'Екатерина',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face',
    rating: 5,
    date: 'Декабрь 2025',
    text: 'Лучшая компания, где я работала! Отличный коллектив, современные технологии, есть возможность учиться и развиваться.',
  },
];