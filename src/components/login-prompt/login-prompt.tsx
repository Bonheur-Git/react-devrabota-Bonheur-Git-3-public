import { Link } from 'react-router-dom';
import { AppRoute } from '../../const';

function LoginPrompt() {
  return (
    <div style={{ 
      marginTop: '24px', 
      padding: '20px', 
      background: 'var(--accent-light)', 
      borderRadius: 'var(--radius)', 
      textAlign: 'center' 
    }}>
      <p style={{ fontSize: '14px', color: 'var(--accent)', fontWeight: '600', marginBottom: '12px' }}>
        Войдите, чтобы оставить отзыв о компании
      </p>
      <Link 
        to={AppRoute.Login} 
        style={{ 
          background: 'var(--accent)', 
          color: '#fff', 
          borderRadius: '8px', 
          padding: '9px 20px', 
          fontSize: '14px', 
          fontWeight: '700', 
          display: 'inline-block',
          textDecoration: 'none'
        }}
      >
        Войти
      </Link>
    </div>
  );
}

export { LoginPrompt };