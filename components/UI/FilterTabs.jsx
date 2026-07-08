const categories = [
  "All",
  "Exam",
  "Event",
  "Placement",
  "General",
];

export default function FilterTabs({
  selected,
  onChange,
}) {
  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onChange(category)}
          className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200
          ${
            selected === category
              ? "bg-blue-600 text-white shadow-md"
              : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}