import { CATEGORY_LABELS, CategoryType } from '../../const';

type EmptyStateProps = {
  category: CategoryType;
};

function EmptyState({ category }: EmptyStateProps) {
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 20px', textAlign: 'center'}}>
      <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#C4B5FD" strokeWidth="1.2" style={{marginBottom: '24px'}}>
        <rect x="2" y="7" width="20" height="14" rx="2"/>
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
        <line x1="12" y1="12" x2="12" y2="16"/>
        <line x1="10" y1="14" x2="14" y2="14"/>
      </svg>
      <h2 style={{fontSize: '20px', fontWeight: '700', marginBottom: '8px', color: 'var(--text)'}}>Вакансий пока нет</h2>
      <p style={{fontSize: '15px', color: 'var(--gray-text)', maxWidth: '320px', lineHeight: '1.6'}}>
        В категории "{CATEGORY_LABELS[category]}" нет доступных вакансий. Попробуйте выбрать другую категорию.
      </p>
    </div>
  );
}

export { EmptyState };