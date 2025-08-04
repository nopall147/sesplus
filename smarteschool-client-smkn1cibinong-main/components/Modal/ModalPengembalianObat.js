import { Modal, Form, Input, DatePicker, Select } from "antd";
import moment from "moment";
import { useEffect } from "react";

const ModalPengembalianObat = ({ visible, onClose, initialData = {}, onSubmit }) => {
    const [form] = Form.useForm();

    useEffect(() => {
        if (visible) {
            form.setFieldsValue({
                student_name: initialData.student_name || "",
                student_class: initialData.student_class || "",
                returned_at: moment(), // default hari ini
                obat: `Obat ${initialData.stock_id_1 || 1}`,
            });
        }
    }, [visible, initialData]);

    const handleFinish = (values) => {
        onSubmit(values);
    };

    return (
        <Modal
            open={visible}
            onCancel={onClose}
            footer={null}
            closable={false}
            centered
            width={700}
            className="custom-pengembalian-modal"
        >
            <div className="modal-wrapper">
                <div className="modal-header">
                    <span>
                        <strong>Form Pengembalian Obat</strong>
                        <div style={{ fontSize: "14px", fontWeight: 400 }}>
                            Isi informasi dibawah ini untuk Mengembalikan Peminjaman obat
                        </div>
                    </span>
                    <span className="modal-close" onClick={onClose}>
                        ✕
                    </span>
                </div>

                <div className="modal-body">
                    <Form
                        layout="vertical"
                        form={form}
                        onFinish={handleFinish}
                        style={{ padding: "1rem 2rem" }}
                    >
                        <Form.Item label="Nama Siswa" name="student_name">
                            <Input placeholder="Masukkan Nama" />
                        </Form.Item>

                        <Form.Item label="Kelas" name="student_class">
                            <Input placeholder="Masukkan Kelas" />
                        </Form.Item>

                        <Form.Item label="Tanggal Pengembalian" name="returned_at">
                            <DatePicker format="DD - MM - YYYY" style={{ width: "100%" }} />
                        </Form.Item>

                        <Form.Item label="Obat" name="obat">
                            <Select
                                disabled
                                defaultValue={
                                    initialData && initialData.stock_id_1
                                        ? `Obat ${initialData.stock_id_1}`
                                        : "Obat 1"
                                }
                            >
                                <Select.Option
                                    value={
                                        initialData && initialData.stock_id_1
                                            ? `Obat ${initialData.stock_id_1}`
                                            : "Obat 1"
                                    }
                                >
                                    {initialData && initialData.stock_id_1
                                        ? `Obat ${initialData.stock_id_1}`
                                        : "Obat 1"}
                                </Select.Option>
                            </Select>

                        </Form.Item>

                        <div className="d-flex justify-content-end gap-3 mt-4">
                            <button type="button" onClick={onClose} className="btn-batal">
                                Batal
                            </button>
                            <button type="submit" className="btn-submit">
                                Submit
                            </button>
                        </div>
                    </Form>
                </div>
            </div>

            <style jsx>{`
        .modal-wrapper {
          background: #f9fbff;
          border-radius: 16px;
          overflow: hidden;
        }

        .modal-header {
          background: linear-gradient(90deg, #007bff, #3f80ff);
          color: white;
          padding: 1rem 2rem;
          font-size: 18px;
          font-weight: 600;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .modal-close {
          font-size: 24px;
          cursor: pointer;
          font-weight: 300;
        }

        .modal-body {
          padding: 1rem 2rem 2rem;
        }

        .btn-batal {
          background: white;
          border: 1px solid #ccc;
          border-radius: 9999px;
          padding: 0.5rem 1.5rem;
          font-weight: 500;
          cursor: pointer;
        }

        .btn-submit {
          background: linear-gradient(to right, #3f80ff, #1a60f5);
          color: white;
          border: none;
          border-radius: 9999px;
          padding: 0.5rem 2rem;
          font-weight: 500;
          cursor: pointer;
        }

        .btn-submit:hover {
          filter: brightness(1.05);
        }
      `}</style>
        </Modal>
    );
};

export default ModalPengembalianObat;
