import Progress from "./common/progress";

const ProductReviewSummary = ({
  productId,
  averageRating = "0.0",
  reviewDistribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  totalReviews = 0,
}) => {
  // Calculate percentage for each rating
  const getPercentage = (rating) => {
    const count = reviewDistribution[rating] || 0;
    return totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0;
  };

  // Helper function to render stars
  const renderStars = (count) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <img
          key={i}
          src={`/images/icons/${i <= count ? "full" : "empty"}-star.svg`}
          alt="star icon"
        />
      );
    }
    return stars;
  };

  return (
    <div className="review-summary">
      <header>
        <h1>{averageRating}</h1>
        <div>
          <div className="stars">
            {renderStars(Math.round(parseFloat(averageRating)))}
          </div>
          <span>Average Rating ({totalReviews} reviews)</span>
        </div>
      </header>
      <div className="ratings-breakdown">
        {[5, 4, 3, 2, 1].map((rating) => {
          const count = reviewDistribution[rating] || 0;
          return (
            <div key={rating}>
              <div>{renderStars(rating)}</div>
              <Progress
                progressBg="rgba(225, 228, 234, 1)"
                progressColor="rgba(82, 88, 102, 1)"
                width={`${getPercentage(rating)}`}
              />
              {/* <span>{count}</span> */}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductReviewSummary;
