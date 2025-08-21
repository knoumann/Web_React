import PropTypes from "prop-types";

const AlertIcon = ({ height = 10, width = 10, color = "#fff" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill="none"
    viewBox="0 0 25 25"
  >
    <path
      fill={color}
      d="M10.88 16.15a1.12 1.12 0 0 1 1.13-1.12 1.11 1.11 0 1 1-1.13 1.12m.36-2.73L11.1 8.2a.898.898 0 0 1 1.262-.917.9.9 0 0 1 .529.917l-.13 5.22a.76.76 0 1 1-1.52 0"
    />
    <path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      d="M12 21.5A9.25 9.25 0 1 0 12 3a9.25 9.25 0 0 0 0 18.5"
    />
  </svg>
);

AlertIcon.propTypes = {
  height: PropTypes.number,
  width: PropTypes.number,
  color: PropTypes.string,
};

export default AlertIcon;
