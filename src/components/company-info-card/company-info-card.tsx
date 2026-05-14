import { CompanyInfo } from '../../types/vacancy';

type CompanyInfoCardProps = {
  companyInfo: CompanyInfo;
};

function CompanyInfoCard({ companyInfo }: CompanyInfoCardProps) {
  // Vérifier si companyInfo existe
  if (!companyInfo) {
    return (
      <div className="vacancy-info-card">
        <div className="vacancy-info-card__title">О компании</div>
        <p style={{ fontSize: '14px', color: '#444', lineHeight: '1.6' }}>
          Информация о компании временно недоступна.
        </p>
      </div>
    );
  }

  return (
    <div className="vacancy-info-card">
      <div className="vacancy-info-card__title">О компании</div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
        <img 
          src={companyInfo.logo} 
          alt={companyInfo.name} 
          style={{ 
            width: '40px', 
            height: '40px', 
            borderRadius: '8px', 
            border: '1px solid var(--gray-border)' 
          }} 
        />
        <div>
          <div style={{ fontWeight: '700', fontSize: '15px' }}>{companyInfo.name}</div>
          <div style={{ fontSize: '13px', color: 'var(--gray-text)' }}>{companyInfo.category}</div>
        </div>
      </div>
      
      <p style={{ fontSize: '14px', color: '#444', lineHeight: '1.6' }}>
        {companyInfo.description}
      </p>
    </div>
  );
}

export { CompanyInfoCard };