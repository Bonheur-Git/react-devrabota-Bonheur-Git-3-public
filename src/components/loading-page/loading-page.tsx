function LoadingPage() {
    return (
      <div className="loading-page" style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        backgroundColor: 'var(--gray-bg)',
        gap: '20px'
      }}>
        <div className="loader" style={{
          width: '50px',
          height: '50px',
          border: '4px solid var(--gray-border)',
          borderTop: '4px solid var(--accent)',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
        <p style={{ color: 'var(--gray-text)', fontSize: '16px' }}>Загрузка...</p>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }
  
  export { LoadingPage };