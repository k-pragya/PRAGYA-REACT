function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  disabled = false,
  className = ""
}) {
    const styles = {
      primary: "bg-blue-600 hover:bg-blue-700 text-white",
      danger: "bg-red-500 hover:bg-red-600 text-white",
      secondary: "bg-gray-200 hover:bg-gray-300 text-gray-800",
      success: "bg-green-600 hover:bg-green-700 text-white"
    };
    return (
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={`px-5 py-2.5 rounded-lg font-medium transition disabled:opacity-50 disabled:cursor-not-allowed ${styles[variant]} ${className}`}
      >
        {children}
      </button>
    );
}
export default Button;