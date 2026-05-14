const AppRoute = {
  Main: '/',
  Login: '/login',
  Favorites: '/favorites',
  Vacancy: '/vacancy/:id',
  NotFound: '*'
} as const;

const AuthorizationStatus = {
  Auth: 'AUTH',
  NoAuth: 'NO_AUTH',
  Unknown: 'UNKNOWN',
} as const;

const Category = {
  Frontend: 'frontend',
  Backend: 'backend',
  Fullstack: 'fullstack',
  Mobile: 'mobile',
  DevOps: 'devops',
} as const;

type CategoryType = typeof Category[keyof typeof Category];

const CATEGORY_LABELS: Record<CategoryType, string> = {
  [Category.Frontend]: 'Frontend',
  [Category.Backend]: 'Backend',
  [Category.Fullstack]: 'Fullstack',
  [Category.Mobile]: 'Mobile',
  [Category.DevOps]: 'DevOps',
};

const DEFAULT_CATEGORY = Category.Frontend;

// Routes API (selon le document)
const APIRoute = {
  Vacancies: '/vacancies',
  Vacancy: '/vacancies/:id',
  Similar: '/vacancies/:id/similar',
  Favorite: '/favorite',
  FavoriteById: '/favorite/:id',
  Comments: '/comments/:id',
  Login: '/login',
  Logout: '/logout',
} as const;

export { 
  AppRoute, 
  AuthorizationStatus, 
  Category, 
  CATEGORY_LABELS, 
  DEFAULT_CATEGORY,
  APIRoute
};

export type { CategoryType };