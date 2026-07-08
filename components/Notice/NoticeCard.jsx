import Card from "../UI/Card";
import Badge from "../UI/Badge";
import { FiEdit2, FiTrash2 } from "react-icons/fi";

export default function NoticeCard({
  notice,
  onEdit,
  onDelete,
}) {
  const formattedDate = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(notice.publishDate));

  return (
    <Card className="overflow-hidden">
      {notice.image ? (
        <img
          src={notice.image}
          alt={notice.title}
          className="mb-5 h-44 w-full rounded-xl object-cover"
        />
      ) : (
        <div className="mb-5 flex h-44 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100">
          <span className="text-6xl">📢</span>
        </div>
      )}

      <div className="mb-4 flex items-center justify-between gap-2">
        <Badge variant={notice.category.toLowerCase()}>
          {notice.category}
        </Badge>

        <Badge
          variant={
            notice.priority.toLowerCase() === "normal"
              ? "low"
              : notice.priority.toLowerCase()
          }
        >
          {notice.priority}
        </Badge>
      </div>

      <h2 className="text-2xl font-bold text-slate-900">
        {notice.title}
      </h2>

      <p className="mt-3 text-slate-600 leading-7">
        {notice.body}
      </p>

      <p className="mt-5 text-sm text-slate-400">
        {formattedDate}
      </p>

      <div className="mt-6 flex gap-3">
        <button
          onClick={() => onEdit(notice)}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 py-3 font-medium transition hover:bg-slate-100"
        >
          <FiEdit2 />
          Edit
        </button>

        <button
          onClick={() => onDelete(notice)}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-500 py-3 font-medium text-white transition hover:bg-red-600"
        >
          <FiTrash2 />
          Delete
        </button>
      </div>
    </Card>
  );
}