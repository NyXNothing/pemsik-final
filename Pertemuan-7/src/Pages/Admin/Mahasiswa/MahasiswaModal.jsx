import Button from "@/Pages/Admin/Components/Button";

const MahasiswaModal = ({ isOpen, isEdit, form, onChange, onClose, onSubmit }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">
            {isEdit ? "Edit Mahasiswa" : "Tambah Mahasiswa"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-xl font-bold"
          >
            &times;
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          {/* Input NIM */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              NIM
            </label>
            <input
              type="text"
              name="nim"
              value={form.nim || ""}
              onChange={onChange}
              placeholder="Contoh: M021"
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>

          {/* Input Nama */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nama
            </label>
            <input
              type="text"
              name="name"
              value={form.name || ""}
              onChange={onChange}
              placeholder="Masukkan nama mahasiswa"
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>

          {/* Input Max SKS */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Max SKS
            </label>
            <input
              type="number"
              name="max_sks"
              value={form.max_sks || ""}
              onChange={onChange}
              placeholder="Contoh: 24"
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>

          <div className="flex justify-end space-x-2 pt-2">
            <Button type="button" variant="secondary" onClick={onClose}>
              Batal
            </Button>
            <Button type="submit">Simpan</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MahasiswaModal;
