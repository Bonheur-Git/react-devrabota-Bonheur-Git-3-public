import { useAppSelector } from '../../hooks';

function ErrorMessage() {
  const error = useAppSelector((state) => state.app.error);
  
  if (!error) return null;
  
  return (
    <div style={{
      position: 'fixed',
      top: 30,
      right: 30,
      padding: '10px 16px',
      background: '#d96666',
      color: '#fff',
      borderRadius: 8,
      zIndex: 9999,
      fontFamily: 'Arial, sans-serif',
      boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
    }}>
      {error}
    </div>
  );
}

export { ErrorMessage };