import { FullVacancy } from '../types/vacancy';

export const vacancies: FullVacancy[] = [
  // 1. Frontend - Яндекс
  {
    id: '1',
    title: 'React-разработчик',
    company: 'Яндекс',
    category: 'frontend',
    salary: 280000,
    type: 'Гибрид',
    employment: 'Полная занятость',
    experience: '3-6 лет',
    city: 'Москва',
    tags: ['React', 'TypeScript', 'Redux', 'Webpack'],
    rating: 4.8,
    isPopular: true,
    isFavorite: false,
    logo: '/img/yandex.svg',
    description: 'Мы ищем опытного React-разработчика в команду Яндекс.Маркета. Вы будете работать над высоконагруженными интерфейсами, которыми пользуются миллионы людей каждый день.',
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
    ],
    companyInfo: {
      name: 'Яндекс',
      logo: '/img/yandex.svg',
      category: 'IT / Технологии',
      description: 'Одна из крупнейших IT-компаний России. Разрабатывает поисковые системы, сервисы и продукты, которыми пользуются десятки миллионов людей.'
    }
  },
  // 2. Frontend - VK
  {
    id: '2',
    title: 'Vue.js Developer',
    company: 'VK',
    category: 'frontend',
    salary: 220000,
    type: 'Удалённо',
    employment: 'Полная занятость',
    experience: '2-5 лет',
    city: 'Санкт-Петербург',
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
    ],
    companyInfo: {
      name: 'VK',
      logo: '/img/vk.svg',
      category: 'Социальная сеть / IT',
      description: 'Крупнейшая социальная сеть в России и СНГ. Развивает экосистему продуктов и сервисов.'
    }
  },
  // 3. Frontend - Авито
  {
    id: '3',
    title: 'Frontend Engineer',
    company: 'Авито',
    category: 'frontend',
    salary: 250000,
    type: 'Гибрид',
    employment: 'Полная занятость',
    experience: '3-5 лет',
    city: 'Москва',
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
    ],
    companyInfo: {
      name: 'Авито',
      logo: '/img/avito.svg',
      category: 'E-commerce / Объявления',
      description: 'Крупнейшая онлайн-платформа для размещения объявлений в России.'
    }
  },
  // 4. Backend - Ozon
  {
    id: '4',
    title: 'Python Backend Engineer',
    company: 'Ozon',
    category: 'backend',
    salary: 260000,
    type: 'Удалённо',
    employment: 'Полная занятость',
    experience: '3-6 лет',
    city: 'Москва',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Kubernetes'],
    rating: 4.6,
    isPopular: false,
    isFavorite: false,
    logo: '/img/ozon.svg',
    description: 'Разработка высоконагруженных сервисов для маркетплейса. Работа с микросервисной архитектурой.',
    requirements: [
      'Опыт коммерческой разработки на Python от 3 лет',
      'Знание FastAPI или Django',
      'Опыт работы с PostgreSQL и Redis',
      'Понимание принципов REST API и микросервисов'
    ],
    duties: [
      'Разработка и поддержка backend-сервисов',
      'Оптимизация запросов к базе данных',
      'Участие в проектировании архитектуры',
      'Написание технической документации'
    ],
    companyInfo: {
      name: 'Ozon',
      logo: '/img/ozon.svg',
      category: 'E-commerce / Маркетплейс',
      description: 'Один из крупнейших онлайн-ритейлеров в России.'
    }
  },
  // 5. Backend - Сбер
  {
    id: '5',
    title: 'Java Backend Developer',
    company: 'Сбер',
    category: 'backend',
    salary: 300000,
    type: 'Гибрид',
    employment: 'Полная занятость',
    experience: '4-8 лет',
    city: 'Москва',
    tags: ['Java', 'Spring Boot', 'Hibernate', 'PostgreSQL', 'Kafka'],
    rating: 4.7,
    isPopular: true,
    isFavorite: false,
    logo: '/img/sber.svg',
    description: 'Разработка высоконагруженных финансовых сервисов для экосистемы Сбера.',
    requirements: [
      'Опыт разработки на Java от 4 лет',
      'Глубокое знание Spring Framework',
      'Опыт работы с микросервисной архитектурой',
      'Понимание принципов SOLID и паттернов проектирования'
    ],
    duties: [
      'Разработка новых микросервисов',
      'Поддержка существующего кода',
      'Участие в архитектурных решениях',
      'Code review и наставничество'
    ],
    companyInfo: {
      name: 'Сбер',
      logo: '/img/sber.svg',
      category: 'Банкинг / Финансы',
      description: 'Крупнейший банк в России, развивающий экосистему цифровых сервисов.'
    }
  },
  // 6. Fullstack - Тинькофф
  {
    id: '6',
    title: 'Fullstack Developer',
    company: 'Тинькофф',
    category: 'fullstack',
    salary: 270000,
    type: 'Офис',
    employment: 'Полная занятость',
    experience: '3-6 лет',
    city: 'Москва',
    tags: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'NestJS'],
    rating: 4.9,
    isPopular: true,
    isFavorite: false,
    logo: '/img/tbank.svg',
    description: 'Разработка fullstack-приложений для банковской экосистемы Тинькофф.',
    requirements: [
      'Опыт коммерческой разработки от 3 лет',
      'Знание React и Node.js',
      'Опыт работы с TypeScript',
      'Понимание принципов REST API'
    ],
    duties: [
      'Разработка фронтенда и бэкенда',
      'Проектирование баз данных',
      'Оптимизация производительности',
      'Участие в code review'
    ],
    companyInfo: {
      name: 'Тинькофф',
      logo: '/img/tbank.svg',
      category: 'Банкинг / FinTech',
      description: 'Один из крупнейших финтех-банков в России.'
    }
  },
  // 7. Mobile - Тинькофф (iOS)
  {
    id: '7',
    title: 'iOS разработчик',
    company: 'Тинькофф',
    category: 'mobile',
    salary: 300000,
    type: 'Офис',
    employment: 'Полная занятость',
    experience: '3-6 лет',
    city: 'Москва',
    tags: ['Swift', 'UIKit', 'SwiftUI', 'Combine', 'CoreData'],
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
    ],
    companyInfo: {
      name: 'Тинькофф',
      logo: '/img/tbank.svg',
      category: 'Банкинг / FinTech',
      description: 'Один из крупнейших финтех-банков в России.'
    }
  },
  // 8. DevOps - Wildberries
  {
    id: '8',
    title: 'DevOps Engineer',
    company: 'Wildberries',
    category: 'devops',
    salary: 350000,
    type: 'Гибрид',
    employment: 'Полная занятость',
    experience: '3-7 лет',
    city: 'Москва',
    tags: ['Kubernetes', 'Terraform', 'AWS', 'GitLab CI', 'Prometheus', 'Grafana'],
    rating: 4.7,
    isPopular: false,
    isFavorite: false,
    logo: '/img/wb.svg',
    description: 'Автоматизация развертывания и мониторинг инфраструктуры крупнейшего маркетплейса.',
    requirements: [
      'Опыт работы с Kubernetes в продакшене от 2 лет',
      'Знание Terraform и Infrastructure as Code',
      'Опыт работы с облачными провайдерами (AWS, Yandex Cloud)',
      'Настройка CI/CD пайплайнов'
    ],
    duties: [
      'Управление инфраструктурой на Kubernetes',
      'Автоматизация развертывания приложений',
      'Мониторинг и обеспечение отказоустойчивости',
      'Оптимизация затрат на облачные ресурсы'
    ],
    companyInfo: {
      name: 'Wildberries',
      logo: '/img/wb.svg',
      category: 'E-commerce / Маркетплейс',
      description: 'Крупнейший онлайн-ретейлер в России по объему продаж.'
    }
  }
];