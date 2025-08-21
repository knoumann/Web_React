import PropTypes from "prop-types";

const EyeOpen = ({ height = 10, width = 10, color = "#fff" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill="none"
    viewBox="0 0 16 16"
  >
    <path
      fill={color}
      fillRule="evenodd"
      d="M0 8l3.08-3.695a6.405 6.405 0 019.84 0L16 8l-3.08 3.695a6.405 6.405 0 01-9.84 0zm8 3a3 3 0 100-6 3 3 0 000 6z"
      clipRule="evenodd"
    />
  </svg>
);

EyeOpen.propTypes = {
  height: PropTypes.number,
  width: PropTypes.number,
  color: PropTypes.string,
};

export default EyeOpen;
