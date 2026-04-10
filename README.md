[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/PlReOLFm)
# 💼 ДевРабота — клиентское приложение

Шаблон проекта для лабораторных работ по React.  
Приложение представляет собой SPA-сервис для поиска и просмотра IT-вакансий.

---

## 🚀 Технологический стек

- ⚛️ **React 18** + **TypeScript**
- ⚡ **Vite** — сборка проекта
- 🧭 **React Router DOM** — маршрутизация
- 🧠 **Redux Toolkit** + **React Redux** — управление состоянием
- 🌐 **Axios** — работа с API
- 🧹 **ESLint** + **Prettier** — качество кода

---

## ▶️ Запуск проекта

```bash
# Установка зависимостей
npm install

# Запуск проекта
npm run dev

# Проверка кода
npm run lint

# Форматирование
npm run format


# Структура проекта 

src/
├── components/   # Переиспользуемые компоненты
├── pages/        # Страницы приложения
├── types/        # Типы и интерфейсы
├── mocks/        # Тестовые данные
├── store/        # Redux store
├── hooks/        # Кастомные хуки
├── services/     # API и работа с токеном
├── const.ts      # Константы
└── main.tsx      # Точка входа