const Review = () => {
  return (
    <div className="review">
      <div className="stars">
        <img src="/images/icons/full-star.svg" alt="stars" />
        <img src="/images/icons/full-star.svg" alt="stars" />
        <img src="/images/icons/full-star.svg" alt="stars" />
        <img src="/images/icons/half-star.svg" alt="stars" />
        <img src="/images/icons/empty-star.svg" alt="stars" />
      </div>
      <p>
        "This t-shirt is a must-have for anyone who appreciates good design. The
        minimalistic yet stylish pattern caught my eye, and the fit is perfect.
        I can see the designer's touch in every aspect of this shirt."
      </p>
      <div className="info">
        <div>
          Ethan R. <img src="/images/icons/checkmark-green.svg" />{" "}
        </div>
        <img src="/images/icons/offline.svg" alt="separator" />
        <div>
          <span>2 days ago</span>
        </div>
      </div>
    </div>
  );
};

export default Review;
