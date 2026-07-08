import Modal from "../UI/Modal";
import Button from "../UI/Button";

export default function DeleteModal({
  isOpen,
  onClose,
  onDelete,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Delete Notice"
    >
      <p className="text-slate-600">
        This action cannot be undone.
      </p>

      <div className="mt-6 flex justify-end gap-3">
        <Button
          variant="outline"
          onClick={onClose}
        >
          Cancel
        </Button>

        <Button
          variant="danger"
          onClick={onDelete}
        >
          Delete
        </Button>
      </div>
    </Modal>
  );
}