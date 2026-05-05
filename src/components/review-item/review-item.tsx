import { Review } from '../../types/review';

type ReviewItemProps = {
  review: Review;
};

function ReviewItem({ review }: ReviewItemProps) {
  // Fonction pour afficher les étoiles en fonction du rating
  const renderStars = () => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        viewBox="0 0 13 12"
        width="14"
        height="14"
        fill={i < review.rating ? '#6C5CE7' : '#E5E7EB'}
      >
        <path
          fillRule="evenodd"
          d="M6.5 9.644L10.517 12 9.451 7.56 13 4.573l-4.674-.386L6.5 0 4.673 4.187 0 4.573 3.549 7.56 2.483 12 6.5 9.644z"
        />
      </svg>
    ));
  };

  return (
    <div className="review-item">
      <img className="review-avatar" src={review.avatar} alt={review.author} />
      <div style={{ flex: 1 }}>
        <div className="review-author">{review.author}</div>
        <div className="review-stars">{renderStars()}</div>
        <div className="review-date">{review.date}</div>
        <p className="review-text">{review.text}</p>
      </div>
    </div>
  );
}

export { ReviewItem };