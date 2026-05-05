import { Review } from '../../types/review';
import { ReviewItem } from '../review-item/review-item';

type ReviewListProps = {
  reviews: Review[];
};

function ReviewList({ reviews }: ReviewListProps) {
  // Fonction pour obtenir le bon déclinaison du mot "отзыв"
  const getReviewsCountText = (count: number) => {
    if (count === 1) return 'отзыв';
    if (count >= 2 && count <= 4) return 'отзыва';
    return 'отзывов';
  };

  return (
    <div className="vacancy-card-block">
      <div className="vacancy-card-block__title">
        Отзывы о компании
        <span style={{ fontSize: '14px', color: 'var(--gray-text)', fontWeight: '400', marginLeft: '8px' }}>
          ({reviews.length} {getReviewsCountText(reviews.length)})
        </span>
      </div>

      {reviews.length > 0 ? (
        reviews.map((review) => (
          <ReviewItem key={review.id} review={review} />
        ))
      ) : (
        <p style={{ textAlign: 'center', color: 'var(--gray-text)', padding: '40px 20px' }}>
          Пока нет отзывов. Будьте первым, кто оставит отзыв!
        </p>
      )}
    </div>
  );
}

export { ReviewList };