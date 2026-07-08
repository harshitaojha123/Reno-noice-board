import { FaBell } from "react-icons/fa";
import { HiOutlineAcademicCap } from "react-icons/hi2";

export default function Navbar() {
  const today = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date());

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Left */}
        <div className="flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md">
            <HiOutlineAcademicCap size={26} />
          </div>

          <div>
            <h1 className="text-lg font-bold text-slate-900">
              
              RENO PLATFORMS·ENGINEERING NOTICEBOARD
            </h1>

            <p className="text-sm text-slate-500">
              Campus Announcement Dashboard
            </p>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-5">
          <span className="hidden rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600 md:block">
            {today}
          </span>

          <button className="relative rounded-xl border border-slate-200 bg-white p-3 transition-all hover:bg-slate-100">
            <FaBell className="text-slate-600" />

            <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-red-500"></span>
          </button>

          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-sm font-bold text-white shadow-md">
            H
          </div>
        </div>
      </div>
    </header>
  );
}