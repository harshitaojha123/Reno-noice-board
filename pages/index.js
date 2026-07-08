import { useState } from "react";
import toast from "react-hot-toast";
import useNotices from "../hooks/useNotices";
import NoticeModal from "../components/Notice/NoticeModal";
import DeleteModal from "../components/Notice/DeleteModal";
import Navbar from "../components/Dashboard/Navbar";
import Hero from "../components/Dashboard/Hero";
import SearchBar from "../components/UI/SearchBar";
import FilterTabs from "../components/UI/FilterTabs";
import NoticeCard from "../components/Notice/NoticeCard";


export default function Home() {
  const [search, setSearch] = useState("");
 const [selected, setSelected] = useState("All");

const {
  notices,
  addNotice,
  editNotice,
  removeNotice,
} = useNotices();

const [isModalOpen, setIsModalOpen] = useState(false);
const [editingNotice, setEditingNotice] = useState(null);

const [deleteNotice, setDeleteNotice] = useState(null);

 

  const filtered = notices.filter((notice) => {
    const matchSearch =
      notice.title.toLowerCase().includes(search.toLowerCase()) ||
      notice.body.toLowerCase().includes(search.toLowerCase());

    const matchCategory =
      selected === "All" || notice.category === selected;

    return matchSearch && matchCategory;
  });

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-8">
       <Hero
  onAdd={() => {
    setEditingNotice(null);
    setIsModalOpen(true);
  }}
/>

        {/* Heading */}
        <section className="mt-10">
          <h2 className="text-3xl font-bold text-slate-900">
            Recent Notices
          </h2>

          <p className="mt-2 text-slate-500">
            Search, filter and manage all campus notices.
          </p>
        </section>

        {/* Search */}
        <div className="mt-8">
          <SearchBar
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Filters */}
        <div className="mt-5">
          <FilterTabs
            selected={selected}
            onChange={setSelected}
          />
        </div>

        {/* Cards */}
        <section className="mt-10">
          {filtered.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filtered.map((notice) => (
                <NoticeCard
                  key={notice.id}
                  notice={notice}
                onEdit={(notice) => {
  setEditingNotice(notice);
  setIsModalOpen(true);
}}
                onDelete={(notice) => {
  setDeleteNotice(notice);
}}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <h3 className="text-xl font-semibold text-slate-700">
                No Notices Found
              </h3>

              <p className="mt-2 text-slate-500">
                Try changing your search or category filter.
              </p>
            </div>
          )}
        </section>
      </main>
      <NoticeModal
  isOpen={isModalOpen}
  onClose={() => setIsModalOpen(false)}
  initialData={editingNotice}
  onSubmit={async (data) => {
    try {
      if (editingNotice) {
        await editNotice(editingNotice.id, data);
        toast.success("Notice Updated");
      } else {
        await addNotice(data);
        toast.success("Notice Created");
      }

      setIsModalOpen(false);
    } catch {
      toast.error("Something went wrong");
    }
  }}
/>

<DeleteModal
  isOpen={!!deleteNotice}
  onClose={() => setDeleteNotice(null)}
  onDelete={async () => {
    await removeNotice(deleteNotice.id);
    toast.success("Notice Deleted");
    setDeleteNotice(null);
  }}
/>
    </div>
  );
}