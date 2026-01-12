import PropTypes from "prop-types";

const Button = ({ label, variant, onClick }) => {
  const baseStyle = "px-4 py-2 h-10 w-20 gap-10 rounded font-semibold";
  const primaryStyle = "bg-blue-500 text-white";
  const secondaryStyle = "bg-gray-300 text-black";
  const finalStyle =
    variant === "secondary"
      ? `${baseStyle} ${secondaryStyle}`
      : `${baseStyle} ${primaryStyle}`;

  return (
    <button className={finalStyle} onClick={onClick}>
      {label}
    </button>
  );
};

Button.defaultProps = {
  variant: "primary",
};

Button.propTypes = {
  label: PropTypes.string.isRequired,
  onClick: PropTypes.func.isRequired,
  variant: PropTypes.oneOf(["primary", "secondary"]),
};

export default Button;
