import { cleanAndFormat, getTimeAgo } from "@/common/commonFunctions";

const Review = ({ data }) => {
  // Create an array for 5 stars
  const stars = [];
  const fullStars = Math.floor(data.rating);
  const hasHalfStar = data.rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  for (let i = 0; i < fullStars; i++) {
    stars.push(
      <img key={`full-${i}`} src="/images/icons/full-star.svg" alt="star" />
    );
  }
  if (hasHalfStar) {
    stars.push(<img key="half" src="/images/icons/half-star.svg" alt="star" />);
  }
  for (let i = 0; i < emptyStars; i++) {
    stars.push(
      <img key={`empty-${i}`} src="/images/icons/empty-star.svg" alt="star" />
    );
  }

  return (
    <div className="review">
      <div className="stars">{stars}</div>
      <p>"{data.review}"</p>
      <div className="info">
        <div>
          {cleanAndFormat(data.name)}
          <img src="/images/icons/checkmark-green.svg" alt="verified" />{" "}
        </div>

        <div>
          <img
            className="separator"
            src="/images/icons/offline.svg"
            alt="separator"
          />
          <span>{getTimeAgo(data.created_at)}</span>
        </div>
      </div>
    </div>
  );
};

export default Review;
