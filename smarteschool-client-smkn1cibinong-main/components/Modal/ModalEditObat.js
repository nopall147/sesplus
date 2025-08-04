// components/Modal/ModalEditObat.js
import { Modal, Input, DatePicker, Select } from "antd";
import { useEffect, useState } from "react";
import dayjs from "dayjs";

const { TextArea } = Input;

const ModalEditObat = ({ visible, onClose, onSubmit, initialData }) => {
  const [form, setForm] = useState({});

  useEffect(() => {
    if (initialData && visible) {
      setForm({
        ...initialData,
        bought_at: initialData?.bought_at ? dayjs(initialData?.bought_at) : null,
        expired_at: initialData?.expired_at ? dayjs(initialData?.expired_at) : null,
      });
    }
  }, [initialData, visible]);

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    if (!form?.bought_at || !form?.expired_at) return;

    const payload = {
      ...form,
      bought_at: form.bought_at.format("YYYY-MM-DD"),
      expired_at: form.expired_at.format("YYYY-MM-DD"),
    };

    onSubmit(payload);
  };

  return (
    <Modal
      title={<div className="fw-bold text-white p-2 rounded" style={{ backgroundColor: '#005eff' }}>Edit Obat</div>}
      visible={visible}
      onCancel={onClose}
      onOk={handleSubmit}
      okText="Simpan"
      cancelText="Batal"
      okButtonProps={{ className: "rounded-pill px-4 fw-bold" }}
      cancelButtonProps={{ className: "rounded-pill px-4 fw-bold" }}
      className="custom-modal"
      centered
    >
      <p className="text-secondary mb-3">Ubah informasi obat sesuai kebutuhan.</p>

      <div className="row">
        <div className="col-md-6">
          <div className="mb-3">
            <label className="form-label">Nama Obat</label>
            <Input
              placeholder="Contoh: Paracetamol"
              value={form?.name || ""}
              onChange={(e) => handleChange("name", e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Tanggal Dibeli</label>
            <DatePicker
              className="w-100"
              placeholder="Tanggal Dibeli"
              value={form?.bought_at || null}
              onChange={(date) => handleChange("bought_at", date)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Jenis Obat</label>
            <Select
              className="w-100"
              placeholder="Pilih Jenis Obat"
              value={form?.type || undefined}
              onChange={(val) => handleChange("type", val)}
              options={[
                { label: "Obat Tablet", value: "Tablet" },
                { label: "Obat Sirup", value: "Sirup" },
                { label: "Obat Salep", value: "Salep" },
              ]}
            />
          </div>
        </div>

        <div className="col-md-6">
          <div className="mb-3">
            <label className="form-label">Nama Merk</label>
            <Input
              placeholder="Contoh: Bodrex"
              value={form?.brand_name || ""}
              onChange={(e) => handleChange("brand_name", e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Tanggal EXP</label>
            <DatePicker
              className="w-100"
              placeholder="Tanggal Exp"
              value={form?.expired_at || null}
              onChange={(date) => handleChange("expired_at", date)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Jumlah</label>
            <Input
              type="number"
              placeholder="Masukkan jumlah"
              value={form?.quantity || ""}
              onChange={(e) => handleChange("quantity", e.target.value)}
            />
          </div>
        </div>

        <div className="col-12">
          <div className="mb-3">
            <label className="form-label">Deskripsi Obat</label>
            <TextArea
              rows={3}
              placeholder="Contoh: Obat penurun panas dan sakit kepala"
              value={form?.description || ""}
              onChange={(e) => handleChange("description", e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Foto Obat</label>
            <div>
              <img
                src={form?.photo_url || "/img/sample-obat.jpg"}
                alt="foto"
                style={{
                  width: 120,
                  height: 120,
                  borderRadius: 8,
                  objectFit: "cover",
                  border: "2px solid #005eff",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default ModalEditObat;
