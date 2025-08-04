// pages/smartschool/data-obat/index.js
import { useEffect, useState } from "react";
import axios from "axios";
import { Button, Input, message, Modal } from "antd";
import Layout from "../../../components/Layout/Layout";
import ModalDetailObat from "../../../components/Modal/ModalDetailObat";
import ModalEditObat from "../../../components/Modal/ModalEditObat";
import ModalTambahObat from "../../../components/Modal/ModalTambahObat";

const BASE_URL = "http://localhost:3333";

const DataObat = () => {
  const [obatList, setObatList] = useState([]);
  const [search, setSearch] = useState("");
  const [detailVisible, setDetailVisible] = useState(false);
  const [editVisible, setEditVisible] = useState(false);
  const [addVisible, setAddVisible] = useState(false);
  const [selectedObat, setSelectedObat] = useState(null);

  const fetchObat = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/obat`);
      setObatList(res.data);
    } catch (error) {
      message.error("Gagal mengambil data obat");
    }
  };

  useEffect(() => {
    fetchObat();
  }, []);

  const handleDelete = async (id) => {
    Modal.confirm({
      title: "Yakin ingin menghapus obat ini?",
      content: "Tindakan ini tidak dapat dibatalkan.",
      okText: "Ya, Hapus",
      okType: "danger",
      cancelText: "Batal",
      onOk: async () => {
        try {
          await axios.delete(`${BASE_URL}/obat/${id}`);
          message.success("Obat berhasil dihapus");
          fetchObat();
        } catch (err) {
          message.error("Gagal menghapus obat");
        }
      },
    });
  };

  const filtered = Array.isArray(obatList)
    ? obatList.filter((o) =>
      o.name?.toLowerCase().includes(search.toLowerCase())
    )
    : [];

  return (
    <Layout isDashboard bagian="data-obat">
      <div className="container">
        <h2 className="mb-4 fw-bold">Data Obat</h2>

        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <p className="mb-1 fw-semibold">
              Jumlah Obat Yang Tersedia: <span className="text-primary">{obatList.length} / {obatList.length}</span>
            </p>
            <p className="mb-0 fw-semibold">
              Obat Yang Dipinjam: <span className="text-primary">-</span>
            </p>
          </div>
          <img src="/img/sample-obat-header.png" alt="Obat" style={{ height: 250 }} />
        </div>

        <div className="d-flex align-items-center gap-2 mb-3">
          <Input
            placeholder="Cari Nama Obat"
            style={{ maxWidth: 300 }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Button className="rounded-pill border" icon={<i className="bi bi-funnel"></i>}>Filter</Button>
          <Button type="primary" className="rounded-pill px-4" onClick={() => setAddVisible(true)}>+ Tambah</Button>
        </div>

        {filtered.map((obat) => (
          <div
            key={obat.id}
            className="d-flex justify-content-between align-items-center border-top py-3"
          >
            <div className="d-flex align-items-center gap-3">
              <div
                style={{
                  backgroundColor: "#3f80ff",
                  width: 50,
                  height: 50,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <i className="bi bi-capsule fs-4 text-white"></i>
              </div>
              <div>
                <h5 className="mb-0">{obat.name}</h5>
                <small>Jenis Obat: {obat.type}</small><br />
                <small>Jumlah: {obat.quantity || "-"}</small>
              </div>
            </div>
            <div className="d-flex gap-2">
              <Button className="rounded-pill px-3" onClick={() => {
                setSelectedObat(obat);
                setDetailVisible(true);
              }}>Detail</Button>
              <Button type="primary" danger className="rounded-pill px-3" onClick={() => handleDelete(obat.id)}> Hapus </Button>
              <Button type="primary" className="rounded-pill px-3" onClick={() => {
                setSelectedObat(obat);
                setEditVisible(true);
              }}>Edit</Button>
            </div>
          </div>
        ))}
      </div>

      <ModalDetailObat
        visible={detailVisible}
        onClose={() => setDetailVisible(false)}
        data={selectedObat}
      />

      <ModalEditObat
        visible={editVisible}
        onClose={() => setEditVisible(false)}
        initialData={selectedObat}
        onSubmit={async (updated) => {
          try {
            await axios.put(`${BASE_URL}/obat/${selectedObat.id}`, updated);
            message.success("Obat berhasil diperbarui");
            setEditVisible(false);
            fetchObat();
          } catch (err) {
            message.error("Gagal update data obat");
          }
        }}
      />

      <ModalTambahObat
        visible={addVisible}
        onClose={() => setAddVisible(false)}
        onSubmit={async (newData) => {
          try {
            await axios.post(`${BASE_URL}/obat`, newData);
            message.success("Obat berhasil ditambahkan");
            setAddVisible(false);
            fetchObat();
          } catch (err) {
            message.error("Gagal menambah obat");
          }
        }}
      />
    </Layout>
  );
};

export default DataObat;
