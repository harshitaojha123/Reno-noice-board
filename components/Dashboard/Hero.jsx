import { FaPlus } from "react-icons/fa";
import Button from "../UI/Button";

export default function Hero({ onAdd }) {
  return (
    <section className="rounded-3xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 p-8 shadow-sm">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Dashboard
          </p>

          <h1 className="text-2xl  font-bold text-slate-900">
            Welcome Back
          </h1>

          <p className="mt-4 text-lg text-slate-600">
            Manage campus announcements efficiently. Create, edit and publish
            notices from one place.
          </p>
        </div>

        <div className="shrink-0">
          <Button
            onClick={onAdd}
            className="flex items-center gap-2 p"
          >
            <FaPlus />
            Create Notice
          </Button>
        </div>
      </div>
    </section>
  );
}