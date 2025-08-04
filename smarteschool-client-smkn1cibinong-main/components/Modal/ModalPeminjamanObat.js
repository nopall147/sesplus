import { useState, useEffect } from "react";
import { DatePicker } from "antd";
import dayjs from "dayjs";
import weekday from "dayjs/plugin/weekday";
import localeData from "dayjs/plugin/localeData";
import "dayjs/locale/id";

// Extend dayjs agar kompatibel dengan AntD DatePicker
dayjs.extend(weekday);
dayjs.extend(localeData);
dayjs.locale("id");

export default function ModalPeminjamanObat({ open, onClose, onSubmit, obatOptions = [], defaultObat1 }) {
  const [form, setForm] = useState({
    nama: "",
    kelas: "",
    tanggal: "",
    obat1: "",
    jumlah1: "",
    obat2: "",
    jumlah2: "",
  });

  // Reset form saat modal dibuka, dan isi obat1 jika defaultObat1 ada
  useEffect(() => {
    if (open) {
      setForm({
        nama: "",
        kelas: "",
        tanggal: "",
        obat1: defaultObat1 || "",
        jumlah1: "",
        obat2: "",
        jumlah2: "",
      });
    }
  }, [open, defaultObat1]);

  const handleChange = (e) => {
    setForm((f) => ({
      ...f,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) onSubmit(form);
  };

  if (!open) return null;

  return (
    <div className="modal-obat-backdrop">
      <div className="modal-obat">
        <div className="modal-obat-header">
          <div>
            <div className="modal-obat-title">Form Peminjaman Obat</div>
            <div className="modal-obat-desc">Isi informasi dibawah ini untuk Mengajukan Peminjaman obat</div>
          </div>
          <button className="modal-obat-close" onClick={onClose} aria-label="Tutup">&times;</button>
        </div>
        <form className="modal-obat-form" onSubmit={handleSubmit}>
          <div className="modal-obat-form-row">
            <label>Nama Siswa</label>
            <input
              name="nama"
              type="text"
              placeholder="Masukkan Nama"
              value={form.nama}
              onChange={handleChange}
              required
            />
          </div>
          <div className="modal-obat-form-row">
            <label>Kelas</label>
            <input
              name="kelas"
              type="text"
              placeholder="Masukkan Kelas"
              value={form.kelas}
              onChange={handleChange}
              required
            />
          </div>
          <div className="modal-obat-form-row">
            <label>Tanggal Peminjaman</label>
            <DatePicker
              name="tanggal"
              className="w-100"
              format="YYYY-MM-DD"
              value={form.tanggal ? dayjs(form.tanggal) : null}
              onChange={(_, dateString) =>
                setForm((f) => ({ ...f, tanggal: dateString }))
              }
              required
              style={{ flex: 1 }}
              placeholder="Pilih tanggal"
            />
          </div>
          <div className="modal-obat-form-row">
            <label>Obat 1</label>
            <select
              name="obat1"
              value={form.obat1}
              onChange={handleChange}
              required
            >
              <option value="">Pilih Obat</option>
              {obatOptions.map((obat) => (
                <option key={obat.id} value={obat.id}>{obat.nama_obat}</option>
              ))}
            </select>
          </div>
          <div className="modal-obat-form-row">
            <label>Obat 2 (Opsional)</label>
            <select
              name="obat2"
              value={form.obat2}
              onChange={handleChange}
            >
              <option value="">Pilih Obat</option>
              {obatOptions.map((obat) => (
                <option key={obat.id} value={obat.id}>{obat.nama_obat}</option>
              ))}
            </select>
          </div>
          <div className="modal-obat-form-row">
            <label>Jumlah Obat 1</label>
            <input
              name="jumlah1"
              type="number"
              min={1}
              placeholder="Masukkan Jumlah Obat 1"
              value={form.jumlah1}
              onChange={handleChange}
              required
            />
          </div>
          <div className="modal-obat-form-row">
            <label>Jumlah Obat 2 (Opsional)</label>
            <input
              name="jumlah2"
              type="number"
              min={1}
              placeholder="Masukkan Jumlah Obat 2"
              value={form.jumlah2}
              onChange={handleChange}
            />
          </div>
          <div className="modal-obat-form-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Batal</button>
            <button type="submit" className="btn-submit">Submit</button>
          </div>
        </form>
      </div>
      <style jsx>{`
        .modal-obat-backdrop {
          position: fixed;
          z-index: 1000;
          inset: 0;
          background: rgba(0,0,0,0.18);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .modal-obat {
          background: #f7fafd;
          border-radius: 20px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.18);
          min-width: 700px;
          max-width: 950px;
          width: 99vw;
          padding: 0 0 2.5rem 0;
          overflow: hidden;
        }
        .modal-obat-header {
          background: linear-gradient(90deg, #2580e8 0%, #2d5fd7 100%);
          color: #fff;
          padding: 1.1rem 2rem 1rem 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-radius: 20px 20px 0 0;
        }
        .modal-obat-title {
          font-size: 1.25rem;
          font-weight: 700;
        }
        .modal-obat-desc {
          font-size: 0.98rem;
          font-weight: 400;
          margin-top: 2px;
          opacity: 0.95;
        }
        .modal-obat-close {
          background: none;
          border: none;
          color: #fff;
          font-size: 2rem;
          font-weight: 700;
          cursor: pointer;
          line-height: 1;
          margin-left: 1rem;
          transition: color 0.2s;
        }
        .modal-obat-close:hover {
          color: #ffb4b4;
        }
        .modal-obat-form {
          padding: 2.5rem 2.5rem 0 2.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.1rem;
        }
        .modal-obat-form-row {
          display: flex;
          align-items: center;
          gap: 2.5rem;
          margin-bottom: 0.2rem;
        }
        .modal-obat-form-row label {
          flex: 0 0 180px;
          font-size: 1rem;
          color: #2d3a4a;
          font-weight: 500;
        }
        .modal-obat-form-row input,
        .modal-obat-form-row select {
          flex: 1 1 0;
          padding: 0.55rem 1.1rem;
          border-radius: 9999px;
          border: 1px solid #d1d5db;
          font-size: 1rem;
          background: #fff;
          outline: none;
          transition: border 0.18s;
        }
        .modal-obat-form-row input:focus,
        .modal-obat-form-row select:focus {
          border: 1.5px solid #2580e8;
        }
        .modal-obat-form-actions {
          display: flex;
          justify-content: flex-end;
          gap: 1.2rem;
          margin-top: 1.8rem;
        }
        .btn-cancel {
          background: #fff;
          border: 1.5px solid #bfc9d8;
          color: #2d3a4a;
          border-radius: 9999px;
          padding: 0.5rem 2.2rem;
          font-size: 1.05rem;
          font-weight: 500;
          cursor: pointer;
          transition: border 0.18s, color 0.18s;
        }
        .btn-cancel:hover {
          border: 1.5px solid #2580e8;
          color: #2580e8;
        }
        .btn-submit {
          background: linear-gradient(90deg, #2580e8 0%, #2d5fd7 100%);
          color: #fff;
          border: none;
          border-radius: 9999px;
          padding: 0.5rem 2.2rem;
          font-size: 1.05rem;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(37,128,232,0.13);
          transition: background 0.18s;
        }
        .btn-submit:hover {
          background: linear-gradient(90deg, #2d5fd7 0%, #2580e8 100%);
        }
        @media (max-width: 900px) {
          .modal-obat {
            min-width: unset;
            max-width: 100vw;
            width: 99vw;
          }
        }
        @media (max-width: 600px) {
          .modal-obat {
            min-width: unset;
            max-width: 100vw;
            padding: 0 0 1.5rem 0;
          }
          .modal-obat-form {
            padding: 1.2rem 1rem 0 1rem;
          }
          .modal-obat-form-row {
            flex-direction: column;
            align-items: stretch;
            gap: 0.5rem;
          }
          .modal-obat-form-row label {
            flex: unset;
            margin-bottom: 0.2rem;
          }
        }
      `}</style>
    </div>
  );
}
