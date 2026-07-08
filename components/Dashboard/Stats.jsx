import Card from "../UI/Card";
import {
  FaClipboardList,
  FaExclamationTriangle,
  FaCalendarAlt,
  FaGraduationCap,
} from "react-icons/fa";

const stats = [
  {
    title: "Total Notices",
    value: 28,
    icon: FaClipboardList,
    color: "text-blue-600",
    bg: "bg-blue-100",
  },
  {
    title: "Urgent",
    value: 8,
    icon: FaExclamationTriangle,
    color: "text-red-600",
    bg: "bg-red-100",
  },
  {
    title: "Exam",
    value: 6,
    icon: FaGraduationCap,
    color: "text-green-600",
    bg: "bg-green-100",
  },
  {
    title: "Events",
    value: 14,
    icon: FaCalendarAlt,
    color: "text-purple-600",
    bg: "bg-purple-100",
  },
];

export default function Stats() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <Card key={item.title}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">
                  {item.title}
                </p>

                <h3 className="mt-2 text-3xl font-bold text-slate-900">
                  {item.value}
                </h3>
              </div>

              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.bg}`}
              >
                <Icon className={`text-2xl ${item.color}`} />
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}