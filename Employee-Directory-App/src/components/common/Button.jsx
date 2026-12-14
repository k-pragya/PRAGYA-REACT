function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  disabled = false,
  className = ""
}) {
    const styles = {
      primary: "bg-[#142B4A] hover:bg-[#203D60] text-white",
      danger: "bg-red-600 hover:bg-red-700 text-white",
      secondary: "bg-[#DCC6A1] hover:bg-[#CEBR8C] text-[#142B4A]",
      success: "bg-green-700 hover:bg-green-800 text-white"
    };
    return (
      <button
        type={type} 
        onClick={onClick}
        disabled={disabled}
        className={`px-4 py-2 rounded-md font-medium  ${styles[variant]} disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      >
        {children}
      </button>
    );
}
export default Button;