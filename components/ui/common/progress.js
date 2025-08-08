const Progress = ({ progressBg, progressColor, width = 0 }) => {
  return (
    <div className="progress-percent">
      <div style={{ backgroundColor: progressBg }}></div>
      <div style={{ backgroundColor: progressColor, width: `${width}%` }}></div>
    </div>
  );
};

export default Progress;
