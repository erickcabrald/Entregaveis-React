const variants = {
  success: "bg-green-100 text-green-700",
  error: "bg-red-100 text-red-700",
  warning: "bg-yellow-100 text-yellow-700",
  info: "bg-blue-100 text-blue-700",
};

function Badge({ children, variant = "info" }) {
  return (
    <span
      className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${variants[variant] || variants.info}`}
    >
      {children}
    </span>
  );
}

export default Badge;
