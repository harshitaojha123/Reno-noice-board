export default function Skeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5">
      <div className="mb-4 h-44 rounded-xl bg-slate-200"></div>

      <div className="mb-3 h-5 w-1/2 rounded bg-slate-200"></div>

      <div className="mb-2 h-4 rounded bg-slate-200"></div>

      <div className="mb-6 h-4 w-3/4 rounded bg-slate-200"></div>

      <div className="flex gap-3">
        <div className="h-10 flex-1 rounded bg-slate-200"></div>
        <div className="h-10 flex-1 rounded bg-slate-200"></div>
      </div>
    </div>
  );
}