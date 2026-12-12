const variants = {
  success: "bg-green-100 border-green-500 text-green-800",
  error: "bg-red-100 border-red-500 text-red-800",
  warning: "bg-yellow-100 border-yellow-500 text-yellow-800",
};

function Alert({ children, variant = "success" }) {
  return (
    <div
      className={`p-4 border-l-4 rounded-lg ${variants[variant] || variants.success}`}
      role="alert"
    >
      {children}
    </div>
  );
}

export default Alert;
