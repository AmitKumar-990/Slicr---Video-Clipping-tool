const Button = ({ children, disabled, ...props }) => {
  return (
    <button
      {...props}
      disabled={disabled}
      className={`px-5 py-2.5 rounded-lg text-white font-medium transition 
        ${disabled 
          ? "bg-gray-300 cursor-not-allowed" 
          : "bg-[#E65C4F] hover:opacity-90"
        }`}
    >
      {children}
    </button>
  );
};

export default Button;