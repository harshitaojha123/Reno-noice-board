import { useState, useEffect } from "react";
import Modal from "../UI/Modal";
import Input from "../UI/Input";
import Button from "../UI/Button";

const initialForm = {
  title: "",
  body: "",
  category: "General",
  priority: "Normal",
  publishDate: "",
  image: "",
};

export default function NoticeModal({
  isOpen,
  onClose,
  initialData,
  onSubmit,
}) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (initialData) {
      setForm({
        ...initialData,
        publishDate: initialData.publishDate
          ? initialData.publishDate.substring(0, 10)
          : "",
      });
    } else {
      setForm(initialForm);
    }
  }, [initialData, isOpen]);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? "Edit Notice" : "Add Notice"}
      maxWidth="max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-2">

        <Input
          label="Title"
          name="title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <div>
          <label className="mb-2 block text-sm font-semibold">
            Body
          </label>

          <textarea
            rows={5}
            name="body"
            value={form.body}
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-slate-300 p-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Category
            </label>

            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 p-3"
            >
              <option>Exam</option>
              <option>Event</option>
              <option>General</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Priority
            </label>

            <select
              name="priority"
              value={form.priority}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 p-3"
            >
              <option>Normal</option>
              <option>Urgent</option>
            </select>
          </div>

        </div>

        <Input
          label="Publish Date"
          type="date"
          name="publishDate"
          value={form.publishDate}
          onChange={handleChange}
          required
        />

        <Input
          label="Image URL (Optional)"
          name="image"
          value={form.image}
          onChange={handleChange}
        />

        <div className="flex justify-end gap-3">

          <Button
            variant="outline"
            type="button"
            onClick={onClose}
          >
            Cancel
          </Button>

          <Button type="submit">
            {initialData ? "Update Notice" : "Create Notice"}
          </Button>

        </div>

      </form>
    </Modal>
  );
}