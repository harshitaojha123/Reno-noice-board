export default function Badge({
  children,
  variant = "default",
}) {
  const styles = {
    exam: "bg-blue-100 text-blue-700",
    event: "bg-green-100 text-green-700",
    placement: "bg-purple-100 text-purple-700",
    general: "bg-slate-100 text-slate-700",

    urgent: "bg-red-100 text-red-700",
    normal: "bg-emerald-100 text-emerald-700",
    high: "bg-orange-100 text-orange-700",
    medium: "bg-yellow-100 text-yellow-700",
    low: "bg-gray-100 text-gray-700",

    default: "bg-slate-100 text-slate-700",
  };

  return (
    <span
      className={`
        inline-flex
        items-center
        justify-center
        rounded-full
        px-3
        py-1
        text-xs
        font-semibold
        capitalize
        whitespace-nowrap
        ${styles[variant] || styles.default}
      `}
    >
      {children}
    </span>
  );
}