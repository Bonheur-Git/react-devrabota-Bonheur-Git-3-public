import { useState } from 'react';
import { useAppDispatch } from '../../hooks';
import { addReviewAction } from '../../store/api-actions';

type ReviewFormProps = {
  vacancyId: string;
};

function ReviewForm({ vacancyId }: ReviewFormProps) {
  const dispatch = useAppDispatch();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [text, setText] = useState('');

  // Validation : rating > 0 et texte entre 10 et 500 caractères
  const isValid = rating > 0 && text.length >= 10 && text.length <= 500;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    
    dispatch(addReviewAction({
      vacancyId,
      rating,
      text,
    }));
    
    // Nettoyer le formulaire
    setRating(0);
    setHoverRating(0);
    setText('');
  };

  // Fonction pour afficher les étoiles
  const renderStars = () => {
    return Array.from({ length: 5 }, (_, i) => {
      const starValue = i + 1;
      const isActive = starValue <= (hoverRating || rating);
      
      return (
        <label
          key={i}
          onMouseEnter={() => setHoverRating(starValue)}
          onMouseLeave={() => setHoverRating(0)}
          onClick={() => setRating(starValue)}
          style={{ cursor: 'pointer' }}
        >
          <svg
            viewBox="0 0 13 12"
            width="28"
            height="28"
            fill={isActive ? '#6C5CE7' : '#E5E7EB'}
            style={{ transition: 'fill 0.2s' }}
          >
            <path
              fillRule="evenodd"
              d="M6.5 9.644L10.517 12 9.451 7.56 13 4.573l-4.674-.386L6.5 0 4.673 4.187 0 4.573 3.549 7.56 2.483 12 6.5 9.644z"
            />
          </svg>
        </label>
      );
    });
  };

  // Obtenir le texte d'aide en fonction de la longueur du texte
  const getHelperText = () => {
    if (text.length === 0) return 'Минимум 10 символов';
    if (text.length < 10) return `Еще ${10 - text.length} символов (минимум 10)`;
    if (text.length > 500) return `Превышено на ${text.length - 500} символов (максимум 500)`;
    return '✓ Отлично!';
  };

  const helperTextColor = () => {
    if (text.length >= 10 && text.length <= 500) return 'green';
    if (text.length > 500) return 'red';
    return 'var(--gray-text)';
  };

  return (
    <div className="review-form">
      <div className="review-form__title">Оставить отзыв о компании</div>
      
      <form onSubmit={handleSubmit}>
        <div className="review-stars-picker">
          {renderStars()}
        </div>

        <textarea
          className="review-textarea"
          placeholder="Расскажите о работе в компании — атмосфера, задачи, рост... (от 10 до 500 символов)"
          value={text}
          onChange={(e) => setText(e.target.value)}
          minLength={10}
          maxLength={500}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
          <span style={{ fontSize: '12px', color: helperTextColor() }}>
            {getHelperText()}
          </span>
          <span style={{ fontSize: '12px', color: 'var(--gray-text)' }}>
            {text.length}/500
          </span>
          <button 
            type="submit" 
            className="review-submit"
            disabled={!isValid}
            style={{
              opacity: isValid ? 1 : 0.5,
              cursor: isValid ? 'pointer' : 'not-allowed'
            }}
          >
            Отправить
          </button>
        </div>
      </form>
    </div>
  );
}

export { ReviewForm };