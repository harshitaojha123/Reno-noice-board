import { HiOutlineDocumentText } from "react-icons/hi2";

export default function EmptyState() {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-16 text-center">
      <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-blue-100">
        <HiOutlineDocumentText
          className="text-blue-600"
          size={45}
        />
      </div>

      <h2 className="mt-6 text-2xl font-bold text-slate-900">
        No Notices Yet
      </h2>

      <p className="mx-auto mt-3 max-w-md text-slate-500">
        Start by creating your first notice. It will appear here once published.
      </p>
    </div>
  );
}