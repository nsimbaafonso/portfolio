const sizes = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3.5 text-sm",
  lg: "px-8 py-4 text-base",
};

const variants = {
  primary: "bg-primary text-white hover:bg-primary/85",
  secondary: "bg-surface text-foreground hover:bg-surface/80",
  outline: "border border-white/15 text-foreground hover:border-primary hover:text-primary",
};

export default function Button({
  children,
  type = "submit",
  size = "md",
  variant = "primary",
  fullWidth = false,
  disabled = false,
  className = "",
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`
        inline-flex items-center justify-center gap-3
        rounded-lg font-semibold
        transition-all duration-300
        cursor-pointer
        disabled:cursor-not-allowed disabled:opacity-50
        ${sizes[size]}
        ${variants[variant]}
        ${fullWidth ? "w-full" : "w-fit"}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}
