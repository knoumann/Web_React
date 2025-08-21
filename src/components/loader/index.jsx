import PropTypes from "prop-types";

const Loader = ({ size = 24, border = 4, color = "#dc2626" }) => {
  return (
    <div
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderWidth: `${border}px`,
        borderTopColor: color,
      }}
      className="border-gray-200 border-t rounded-full animate-spin place-self-center"
    />
  );
};

Loader.propTypes = {
  size: PropTypes.number,
  border: PropTypes.number,
  color: PropTypes.string,
};

export default Loader;
