import Loader from "./loader";

const LoaderWithText = ({ text }) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "8px",
      }}
    >
      {text} <Loader margin="0px" />
    </div>
  );
};

export default LoaderWithText;
