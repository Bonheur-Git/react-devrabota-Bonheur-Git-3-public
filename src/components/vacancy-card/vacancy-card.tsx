export function VacancyCard() {
    return (
      <article className="job-card">
        {/* Partie Coeur */}
        <button className="job-card__bookmark-btn">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="#6C5CE7" stroke="#6C5CE7" strokeWidth="1.8">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
        </button>
        
  
        <img className="job-card__logo" src="/img/vk.svg" alt="Вконтакте" />
  
        <div className="job-card__company">VK</div>
  
        <div className="job-card__title">
          Vue.js Developer
        </div>
  
        <div className="job-card__tags">
          <span className="job-card__tag">Vue3</span>
          <span className="job-card__tag">JavaScript</span>
          <span className="job-card__tag" style={{background: '#E5E7EB', color: '#1A1A2E'}}>Удаленно</span>
        </div>
  
        <div className="job-card__footer">
          <div className="job-card__salary">
            220 000 ₽ <span>/мес</span>
            <div className="job-card__rating">
            ★★★★★ 4.5
            </div>
            
          </div>
          
        </div>
        
      </article>
    );
  }