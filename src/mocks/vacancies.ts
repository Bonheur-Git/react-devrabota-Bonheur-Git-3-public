import { FullVacancy } from '../types/vacancy';

export const vacancies: FullVacancy[] = [
  {
    id: '1',
    title: 'React-разработчик',
    company: 'Яндекс',
    category: 'frontend',
    salary: 280000,
    type: 'Гибрид',
    tags: ['React', 'TypeScript', 'Redux', 'Webpack'],
    rating: 4.8,
    isPopular: true,
    isFavorite: false,
    logo: '/img/yandex.svg',
    description: 'Разработка высоконагруженных интерфейсов для Яндекс.Маркета. В команде ценятся инициативность, технические знания и умение объяснять сложные вещи простыми словами.',
    requirements: [
      'Опыт коммерческой разработки на React от 3 лет',
      'Уверенное знание TypeScript',
      'Опыт работы с Redux / Redux Toolkit',
      'Понимание принципов работы браузера и оптимизации производительности',
      'Опыт написания unit и интеграционных тестов'
    ],
    duties: [
      'Разработка и поддержка клиентских интерфейсов на React',
      'Участие в code review и менторство junior-разработчиков',
      'Взаимодействие с продуктовыми командами и дизайнерами',
      'Оптимизация производительности приложения'
    ]
  },
  {
    id: '2',
    title: 'Vue.js Developer',
    company: 'VK',
    category: 'frontend',
    salary: 220000,
    type: 'Удалённо',
    tags: ['Vue 3', 'JavaScript', 'Pinia', 'Vite'],
    rating: 4.5,
    isPopular: false,
    isFavorite: true,
    logo: '/img/vk.svg',
    description: 'Разработка интерфейсов для социальной сети ВКонтакте. Работа с миллионной аудиторией.',
    requirements: [
      'Опыт коммерческой разработки на Vue.js от 2 лет',
      'Хорошее знание JavaScript/TypeScript',
      'Опыт работы с Vue 3 и Composition API',
      'Понимание принципов работы SPA'
    ],
    duties: [
      'Разработка новых функций социальной сети',
      'Оптимизация производительности',
      'Участие в code review',
      'Написание unit-тестов'
    ]
  },
  {
    id: '3',
    title: 'Frontend Engineer',
    company: 'Авито',
    category: 'frontend',
    salary: 250000,
    type: 'Гибрид',
    tags: ['React', 'CSS', 'Next.js', 'Jest'],
    rating: 4.2,
    isPopular: false,
    isFavorite: false,
    logo: '/img/avito.svg',
    description: 'Разработка фронтенда для крупнейшей площадки объявлений.',
    requirements: [
      'Опыт коммерческой разработки на React от 2 лет',
      'Уверенное знание CSS/SCSS',
      'Опыт работы с Next.js',
      'Понимание принципов доступности (a11y)'
    ],
    duties: [
      'Разработка пользовательских интерфейсов',
      'Оптимизация загрузки страниц',
      'Сотрудничество с дизайнерами',
      'Участие в Agile-процессах'
    ]
  },
  {
    id: '4',
    title: 'UI-разработчик',
    company: 'Тинькофф',
    category: 'frontend',
    salary: 190000,
    type: 'Офис',
    tags: ['Angular', 'TypeScript', 'RxJS', 'SCSS'],
    rating: 4.0,
    isPopular: false,
    isFavorite: false,
    logo: '/img/tbank.svg',
    description: 'Создание интерфейсов для банковских приложений.',
    requirements: [
      'Опыт работы с Angular от 2 лет',
      'Знание TypeScript',
      'Опыт работы с RxJS',
      'Понимание паттернов проектирования'
    ],
    duties: [
      'Разработка UI-компонентов',
      'Интеграция с backend API',
      'Рефакторинг существующего кода',
      'Участие в технических встречах'
    ]
  },
  {
    id: '5',
    title: 'Python Backend Engineer',
    company: 'Ozon',
    category: 'backend',
    salary: 260000,
    type: 'Удалённо',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'Docker'],
    rating: 4.6,
    isPopular: false,
    isFavorite: false,
    logo: '/img/ozon.svg',
    description: 'Разработка высоконагруженных сервисов для маркетплейса. Работа с микросервисной архитектурой.',
    requirements: [
      'Опыт коммерческой разработки на Python от 4 лет',
      'Знание FastAPI или Django',
      'Опыт работы с PostgreSQL и Redis',
      'Понимание принципов REST API и микросервисов'
    ],
    duties: [
      'Разработка и поддержка backend-сервисов',
      'Оптимизация запросов к базе данных',
      'Участие в проектировании архитектуры',
      'Написание технической документации'
    ]
  },
  {
    id: '6',
    title: 'iOS разработчик',
    company: 'Тинькофф',
    category: 'mobile',
    salary: 300000,
    type: 'Офис',
    tags: ['Swift', 'UIKit', 'SwiftUI', 'Combine'],
    rating: 4.9,
    isPopular: true,
    isFavorite: false,
    logo: '/img/tbank.svg',
    description: 'Разработка мобильного приложения Тинькофф для iOS. Работа в команде профессионалов.',
    requirements: [
      'Опыт разработки на Swift от 3 лет',
      'Знание UIKit и SwiftUI',
      'Понимание архитектурных паттернов (MVVM, VIPER)',
      'Опыт работы с REST API'
    ],
    duties: [
      'Разработка новых функций мобильного приложения',
      'Поддержка и рефакторинг существующего кода',
      'Участие в планировании спринтов',
      'Code review и менторство'
    ]
  },
  {
    id: '7',
    title: 'DevOps Engineer',
    company: 'Wildberries',
    category: 'devops',
    salary: 350000,
    type: 'Гибрид',
    tags: ['Kubernetes', 'Terraform', 'AWS', 'GitLab CI', 'Prometheus'],
    rating: 4.7,
    isPopular: false,
    isFavorite: false,
    logo: '/img/wb.svg',
    description: 'Автоматизация развертывания и мониторинг инфраструктуры крупнейшего маркетплейса.',
    requirements: [
      'Опыт работы с Kubernetes в продакшене от 2 лет',
      'Знание Terraform и Infrastructure as Code',
      'Опыт работы с облачными провайдерами (AWS)',
      'Настройка CI/CD пайплайнов'
    ],
    duties: [
      'Управление инфраструктурой на Kubernetes',
      'Автоматизация развертывания приложений',
      'Мониторинг и обеспечение отказоустойчивости',
      'Оптимизация затрат на облачные ресурсы'
    ]
  },
  {
    id: '8',
    title: 'Fullstack Developer',
    company: 'Sber',
    category: 'fullstack',
    salary: 270000,
    type: 'Гибрид',
    tags: ['React', 'Node.js', 'PostgreSQL', 'TypeScript'],
    rating: 4.4,
    isPopular: false,
    isFavorite: false,
    logo: '/img/sber.svg',
    description: 'Разработка fullstack-приложений для экосистемы Сбера.',
    requirements: [
      'Опыт коммерческой разработки от 3 лет',
      'Знание React и Node.js',
      'Опыт работы с PostgreSQL',
      'Понимание принципов REST API'
    ],
    duties: [
      'Разработка фронтенда и бэкенда',
      'Проектирование баз данных',
      'Оптимизация производительности',
      'Участие в code review'
    ]
  }
];