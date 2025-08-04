// components/Modal/ModalTambahObat.js
import {
  Modal,
  Input,
  DatePicker,
  Select,
  Form,
  InputNumber,
  Upload,
  message,
} from "antd";
import { UploadOutlined } from "@ant-design/icons";
import axios from "axios";
import { useEffect, useState } from "react";

const { TextArea } = Input;

const ModalTambahObat = ({ visible, onClose, onSubmit }) => {
  const [form] = Form.useForm();
  const [uploading, setUploading] = useState(false);
  const [fileUrl, setFileUrl] = useState("");

  const handleFinish = (values) => {
    const formatted = {
      ...values,
      bought_at: values.bought_at?.format("YYYY-MM-DD"),
      expired_at: values.expired_at?.format("YYYY-MM-DD"),
    };
    onSubmit(formatted);
    form.resetFields();
    setFileUrl("");
  };

  useEffect(() => {
    if (!visible) {
      form.resetFields();
      setFileUrl("");
    }
  }, [visible]);

  return (
    <Modal
      visible={visible}
      onCancel={onClose}
      onOk={() => form.submit()}
      okText="Simpan"
      cancelText="Batal"
      okButtonProps={{ className: "rounded-pill px-4 fw-bold" }}
      cancelButtonProps={{ className: "rounded-pill px-4 fw-bold" }}
      title={<div className="fw-bold text-white p-2 rounded" style={{ backgroundColor: '#005eff' }}>Tambah Obat Baru</div>}
      centered
      className="custom-modal"
    >
      <p className="text-secondary mb-3">
        Lengkapi data berikut untuk menambahkan obat baru ke dalam database.
      </p>

      <Form form={form} layout="vertical" onFinish={handleFinish} autoComplete="off" className="row">
        <div className="col-md-6">
          <Form.Item
            label="Nama Obat"
            name="name"
            rules={[{ required: true, message: "Nama obat wajib diisi" }]}
          >
            <Input placeholder="Contoh: Paracetamol" />
          </Form.Item>

          <Form.Item
            label="Tanggal Dibeli"
            name="bought_at"
            rules={[{ required: true, message: "Tanggal beli wajib diisi" }]}
          >
            <DatePicker className="w-100" format="YYYY-MM-DD" />
          </Form.Item>

          <Form.Item
            label="Jenis Obat"
            name="type"
            rules={[{ required: true, message: "Jenis obat wajib dipilih" }]}
          >
            <Select placeholder="Pilih Jenis">
              <Select.Option value="Tablet">Tablet</Select.Option>
              <Select.Option value="Sirup">Sirup</Select.Option>
              <Select.Option value="Salep">Salep</Select.Option>
            </Select>
          </Form.Item>
        </div>

        <div className="col-md-6">
          <Form.Item
            label="Nama Merk"
            name="brand_name"
            rules={[{ required: true, message: "Merk obat wajib diisi" }]}
          >
            <Input placeholder="Contoh: Bodrex" />
          </Form.Item>

          <Form.Item
            label="Tanggal EXP"
            name="expired_at"
            rules={[{ required: true, message: "Tanggal exp wajib diisi" }]}
          >
            <DatePicker className="w-100" format="YYYY-MM-DD" />
          </Form.Item>

          <Form.Item
            label="Jumlah"
            name="quantity"
            rules={[{ required: true, message: "Jumlah wajib diisi" }]}
          >
            <InputNumber min={1} className="w-100" placeholder="Masukkan jumlah stok" />
          </Form.Item>
        </div>

        <div className="col-12">
          <Form.Item
            label="Upload Foto Obat"
            name="photo_url"
            rules={[{ required: true, message: "Foto wajib diunggah" }]}
          >
            <Upload
              name="file"
              listType="picture"
              showUploadList={false}
              customRequest={async ({ file, onSuccess, onError }) => {
                setUploading(true);
                const formData = new FormData();
                formData.append("file", file);
                try {
                  const res = await axios.post("http://localhost:3333/upload-obat-photo", formData, {
                    headers: { "Content-Type": "multipart/form-data" },
                  });
                  const imageUrl = res.data.url;
                  setFileUrl(imageUrl);
                  form.setFieldsValue({ photo_url: imageUrl });
                  onSuccess("ok");
                } catch (err) {
                  message.error("Gagal upload gambar");
                  onError(err);
                } finally {
                  setUploading(false);
                }
              }}
            >
              <button type="button" className="btn btn-outline-primary" disabled={uploading}>
                <UploadOutlined /> {uploading ? "Mengunggah..." : "Pilih Gambar"}
              </button>
            </Upload>
            {fileUrl && (
              <img
                src={fileUrl}
                alt="preview"
                style={{ marginTop: 10, maxWidth: "100%", borderRadius: 8, border: "1px solid #ddd" }}
              />
            )}
          </Form.Item>

          <Form.Item label="Deskripsi Obat" name="description">
            <TextArea rows={3} placeholder="Contoh: Obat penurun panas dan sakit kepala" />
          </Form.Item>
        </div>
      </Form>
    </Modal>
  );
};

export default ModalTambahObat;
