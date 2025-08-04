import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../../../components/Layout/Layout";
import ModalPengembalianObat from "../../../components/Modal/ModalPengembalianObat";
import ModalBerhasilObat from "../../../components/Modal/ModalBerhasilObat";
import { Input, Button } from "antd";

const BASE_URL = "http://localhost:3333";

const PengembalianObat = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedObat, setSelectedObat] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [successVisible, setSuccessVisible] = useState(false);

  const fetchData = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/pengembalian`);
      setData(Array.isArray(res.data) ? res.data : res.data?.data || []);
    } catch (err) {
      console.error("Gagal mengambil data:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filtered = data.filter((item) =>
    item.student_name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Layout isDashboard bagian="pengembalian-obat">
      <div className="container py-4">
        <h2 className="fw-bold mb-4">Pengembalian Obat</h2>

        <div
          className="d-flex justify-content-between align-items-center p-3 mb-4"
          style={{ backgroundColor: "#f5f8ff", borderRadius: "12px" }}
        >
          <div>
            <div>Obat Yang Belum Dikembalikan</div>
            <div style={{ color: "#2f80ed", fontWeight: "bold", fontSize: 18 }}>
              {data.length}
            </div>
          </div>
          <img src="/img/sample-obat-header.png" alt="obat" height={250} />
        </div>

        <div className="d-flex align-items-center gap-2 mb-4">
          <Input
            placeholder="Cari Nama Siswa"
            style={{ maxWidth: 300 }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Button icon={<i className="bi bi-funnel"></i>}>Filter</Button>
        </div>

        <div className="d-flex flex-column gap-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="d-flex justify-content-between align-items-center border-bottom pb-3"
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
                  <i className="bi bi-image fs-4 text-white"></i>
                </div>
                <div>
                  <h5 className="mb-0">Obat untuk {item.student_name}</h5>
                  <small>Jenis Obat (stock_id_1): {item.stock_id_1}</small>
                  <br />
                  <small>Jumlah: {item.quantity_1}</small>
                </div>
              </div>
              <Button
                type="primary"
                style={{ borderRadius: 20, padding: "0.5rem 1.5rem" }}
                onClick={() => {
                  setSelectedObat(item);
                  setModalVisible(true);
                }}
              >
                Kembalikan
              </Button>
            </div>
          ))}
        </div>

        <ModalPengembalianObat
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          initialData={selectedObat}
          onSubmit={async () => {
            try {
              await axios.put(`${BASE_URL}/pengembalian/${selectedObat.id}`, {
                status: "selesai",
              });
              setModalVisible(false);
              setSuccessVisible(true);
              fetchData();
            } catch {
              alert("Gagal mengembalikan");
            }
          }}
        />

        <ModalBerhasilObat
          open={successVisible}
          onClose={() => setSuccessVisible(false)}
        />
      </div>
    </Layout>
  );
};

export default PengembalianObat;
