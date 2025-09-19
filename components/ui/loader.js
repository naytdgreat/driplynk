const Loader = ({
  color,
  size = "16px",
  bColor = "#ccc",
  bTopColor = "gray",
  margin = "10px",
}) => {
  return (
    <>
      <style jsx>{`
        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>

      <span
        style={{
          margin: margin,
          display: "inline-flex",
          width: size,
          height: size,
          border: `2px solid ${bColor}`,
          borderTop: `2px solid ${bTopColor}`,
          borderRadius: "50%",
          animation: "spin 1s linear infinite",
        }}
      ></span>
    </>
  );
};

export default Loader;
