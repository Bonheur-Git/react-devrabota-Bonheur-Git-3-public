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
  
  export { AppRoute, AuthorizationStatus };