import { useState } from "react";

type ReviewFormProps = {
  companyName: string;
  onSubmit: (review: { rating: number; text: string }) => void;
};

export function ReviewForm({ companyName, onSubmit }: ReviewFormProps) {
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [reviewText, setReviewText] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating > 0 && reviewText.trim()) {
      onSubmit({ rating, text: reviewText });
      setRating(0);
      setReviewText("");
    }
  };

  return (
    <div className="review-form">
      <div className="review-form__title">Оставить отзыв о компании {companyName}</div>
      
      <form onSubmit={handleSubmit}>
        <div className="review-stars-picker">
          {[1, 2, 3, 4, 5].map((star) => (
            <label
              key={star}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
              onClick={() => setRating(star)}
            >
              <svg
                viewBox="0 0 13 12"
                width="28"
                height="28"
                fill={star <= (hoverRating || rating) ? "#6C5CE7" : "#E5E7EB"}
                style={{ transition: "fill 0.2s", cursor: "pointer" }}
              >
                <path
                  fillRule="evenodd"
                  d="M6.5 9.644L10.517 12 9.451 7.56 13 4.573l-4.674-.386L6.5 0 4.673 4.187 0 4.573 3.549 7.56 2.483 12 6.5 9.644z"
                />
              </svg>
            </label>
          ))}
        </div>

        <textarea
          className="review-textarea"
          placeholder="Расскажите о работе в компании — атмосфера, задачи, рост..."
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          required
        />

        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button 
            type="submit" 
            className="review-submit"
            disabled={rating === 0 || !reviewText.trim()}
          >
            Отправить
          </button>
        </div>
      </form>
    </div>
  );
}