import { useState, useEffect, useRef } from "react";
import { getObatStocks, postObatRequest } from "../../../client/ObatClient";
import ModalPermintaanObat from "../../../components/Modal/ModalPermintaanObat";
import ModalPeminjamanObat from "../../../components/Modal/ModalPeminjamanObat";
import ModalSuccessObat from "../../../components/Modal/ModalSuccessObat";
import { useRouter } from "next/router";

// Custom hook untuk deteksi hydration
function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}

export default function PengajuanObat() {
  const hydrated = useHydrated();

  const [search, setSearch] = useState("");
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedObatId, setSelectedObatId] = useState(null);
  const [modalPeminjamanOpen, setModalPeminjamanOpen] = useState(false);
  const [selectedObatIdPeminjaman, setSelectedObatIdPeminjaman] = useState(null);
  const [successOpen, setSuccessOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const router = useRouter();

  const [filterOpen, setFilterOpen] = useState(false);
  const [jenisFilter, setJenisFilter] = useState("");
  const filterRef = useRef();

  // Jenis obat yang tersedia (otomatis dari data, unik, case-insensitive)
  const jenisOptions = Array.from(
    new Set(
      medicines
        .map((m) => (m.jenis_obat || m.type || "-"))
        .filter(Boolean)
        .map((j) => {
          // Normalisasi: "Tablet" -> "Obat Tablet", "tablet" -> "Obat Tablet"
          let val = (j || "").toString().trim();
          if (!/^obat\s/i.test(val)) val = "Obat " + val.charAt(0).toUpperCase() + val.slice(1).toLowerCase();
          else val = "Obat " + val.replace(/^obat\s*/i, "").charAt(0).toUpperCase() + val.replace(/^obat\s*/i, "").slice(1).toLowerCase();
          return val;
        })
    )
  );

  // Tutup dropdown filter jika klik di luar
  useEffect(() => {
    function handleClickOutside(e) {
      if (filterRef.current && !filterRef.current.contains(e.target)) {
        setFilterOpen(false);
      }
    }
    if (filterOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [filterOpen]);

  // Fetch data obat dari API
  useEffect(() => {
    setLoading(true);
    getObatStocks()
      .then((res) => {
        console.log("DATA OBAT:", res?.data);
        // Pastikan data array, fallback ke [] jika tidak ada data
        // Map data dari API ke format yang konsisten dengan UI
        const data = Array.isArray(res?.data) ? res.data : [];
        const mappedData = data.map((item) => ({
          id: item.id || item._id,
          nama_obat: item.name || item.nama_obat || "-",
          jenis_obat: item.type || item.jenis_obat || "-",
          jumlah: item.quantity ?? item.jumlah ?? 0,
          brand: item.brandName || item.brand || "-",
          deskripsi: item.description || item.deskripsi || "-",
          kedaluwarsa: item.expiredAt || item.kedaluwarsa || "-",
          gambar: item.photoUrl || item.gambar || "",
          // tambahkan field lain jika dibutuhkan
        }));
        setMedicines(mappedData);
      })
      .catch(() => setMedicines([]))
      .finally(() => setLoading(false));
  }, []);

  // Filter berdasarkan nama dan jenis (case-insensitive, support "Obat Tablet" atau "tablet" dsb)
  const filteredMedicines = medicines.filter((med) => {
    const matchNama = med.nama_obat?.toLowerCase().includes(search.toLowerCase());
    let medJenis = (med.jenis_obat || med.type || "").toString().trim();
    // Normalisasi jenis obat pada data
    if (!/^obat\s/i.test(medJenis)) medJenis = "Obat " + medJenis.charAt(0).toUpperCase() + medJenis.slice(1).toLowerCase();
    else medJenis = "Obat " + medJenis.replace(/^obat\s*/i, "").charAt(0).toUpperCase() + medJenis.replace(/^obat\s*/i, "").slice(1).toLowerCase();
    const matchJenis = !jenisFilter || medJenis.toLowerCase() === jenisFilter.toLowerCase();
    return matchNama && matchJenis;
  });
  const jumlahObat = loading ? 0 : medicines.length;

  // Handler untuk buka modal permintaan
  const handleAjukanPermintaan = (obatId) => {
    setSelectedObatId(obatId);
    setModalOpen(true);
  };

  // Handler untuk buka modal peminjaman
  const handleAjukanPeminjaman = (obatId) => {
    setSelectedObatIdPeminjaman(obatId);
    setModalPeminjamanOpen(true);
  };

  // Handler submit form modal permintaan
  const handleSubmitPermintaan = async (form) => {
    try {
      // Payload sesuai controller backend
      const payload = {
        student_name: form.nama,
        student_class: form.kelas,
        borrowed_at: form.tanggal,
        stock_id_1: form.obat1,
        quantity_1: Number(form.jumlah1),
        stock_id_2: form.obat2 || null,
        quantity_2: form.obat2 && form.jumlah2 ? Number(form.jumlah2) : null,
      };
      console.log("Kirim payload:", payload);
      const response = await postObatRequest(payload);
      console.log("Respons API:", response);
      setModalOpen(false);
      setSuccessMessage("Permintaan Obat Berhasil");
      setSuccessOpen(true);
      // Refresh data jika perlu
      setLoading(true);
      getObatStocks()
        .then((res) => {
          const data = Array.isArray(res?.data) ? res.data : [];
          const mappedData = data.map((item) => ({
            id: item.id || item._id,
            nama_obat: item.name || item.nama_obat || "-",
            jenis_obat: item.type || item.jenis_obat || "-",
            jumlah: item.quantity ?? item.jumlah ?? 0,
            brand: item.brandName || item.brand || "-",
            deskripsi: item.description || item.deskripsi || "-",
            kedaluwarsa: item.expiredAt || item.kedaluwarsa || "-",
            gambar: item.photoUrl || item.gambar || "",
          }));
          setMedicines(mappedData);
        })
        .catch(() => setMedicines([]))
        .finally(() => setLoading(false));
    } catch (err) {
      console.log("Gagal mengajukan permintaan obat:", err);
      alert("Gagal mengajukan permintaan obat.");
    }
  };

  // Handler submit form modal peminjaman
  const handleSubmitPeminjaman = async (form) => {
    try {
      // Payload sama seperti permintaan
      const payload = {
        student_name: form.nama,
        student_class: form.kelas,
        borrowed_at: form.tanggal,
        stock_id_1: form.obat1,
        quantity_1: Number(form.jumlah1),
        stock_id_2: form.obat2 || null,
        quantity_2: form.obat2 && form.jumlah2 ? Number(form.jumlah2) : null,
      };
      console.log("Kirim payload (peminjaman):", payload);
      const response = await postObatRequest(payload);
      console.log("Respons API (peminjaman):", response);
      setModalPeminjamanOpen(false);
      setSuccessMessage("Peminjaman Obat Berhasil");
      setSuccessOpen(true);
      // Refresh data jika perlu
      setLoading(true);
      getObatStocks()
        .then((res) => {
          const data = Array.isArray(res?.data) ? res.data : [];
          const mappedData = data.map((item) => ({
            id: item.id || item._id,
            nama_obat: item.name || item.nama_obat || "-",
            jenis_obat: item.type || item.jenis_obat || "-",
            jumlah: item.quantity ?? item.jumlah ?? 0,
            brand: item.brandName || item.brand || "-",
            deskripsi: item.description || item.deskripsi || "-",
            kedaluwarsa: item.expiredAt || item.kedaluwarsa || "-",
            gambar: item.photoUrl || item.gambar || "",
          }));
          setMedicines(mappedData);
        })
        .catch(() => setMedicines([]))
        .finally(() => setLoading(false));
    } catch (err) {
      console.log("Gagal mengajukan peminjaman obat:", err);
      alert("Gagal mengajukan peminjaman obat.");
    }
  };

  if (!hydrated) {
    // Jangan render apa-apa sebelum hydration
    return null;
  }

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }
        html, body, #__next {
          margin: 0; padding: 0; height: 100%;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: #fff;
          color: #333;
        }
        a {
          text-decoration: none;
          color: inherit;
        }
        /* HEADER OBAT STYLE */
        .header-obat-bg {
          background: linear-gradient(90deg, #2879DF, #1E61B9 85%);
          padding: 0;
          margin: 0;
          box-shadow: 0 3px 10px #0001;
        }
        .navbar-obat {
          max-width: 1200px;
          margin: auto;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          position: relative;
          padding: 0.4rem 2.8vw 0.6rem 1vw;
        }
        .navobat-left {
          display: flex;
          align-items: center;
          cursor: pointer;
        }
        .navobat-title {
          color: #fff;
          font-size: 1.22rem;
          font-weight: 700;
          margin-left: 4px;
        }
        .navobat-menu {
          display: flex;
          gap: 22px;
          list-style: none;
          margin: 0;
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
        }
        .navobat-link {
          color: #bebebeff; /* abu-abu terang sebelum hover */
          font-weight: 500;
          font-size: 1.04rem;
          padding: 2px 0 6px 0;
          border-bottom: 2.2px solid transparent;
          transition: color 0.18s;
          text-decoration: none;
        }
        .navobat-link.active {
          color: #fff; /* terang jika aktif */
        }
        .navobat-link:hover {
          color: #fff; /* terang saat hover */
        }
        @media (max-width: 600px) {
          .navbar-obat {
            padding: 0.5rem 0.6rem;
          }
          .navobat-title {
            font-size: 1.06rem;
          }
          .navobat-menu {
            gap: 12px;
          }
        }

        main {
          max-width: 1024px;
          margin: 2rem auto 4rem;
          padding: 0 1rem;
        }

        /* Section Data Obat Title and card */
        .data-obat-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 2rem;
          padding: 0;
          background: none;
          border-radius: 0;
          box-sizing: border-box;
        }
        .data-obat-summary-box {
          background: #f7faff;
          border-radius: 8px;
          padding: 1.1rem 1.5rem 1.1rem 1.5rem;
          min-width: 270px;
          margin-top: 32px;
          margin-bottom: 12px;
          box-shadow: none;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .data-obat-header .text {
          font-weight: 600;
          font-size: 1.45rem;
          color: #222;
          margin-bottom: 0.7rem;
        }
        .data-obat-summary-label {
          font-size: 1.01rem;
          color: #222;
          font-weight: 500;
          margin-bottom: 0.2rem;
        }
        .data-obat-summary-value {
          color: #2563eb;
          font-size: 1.35rem;
          font-weight: 700;
          margin-top: 0.1rem;
          margin-bottom: 0.1rem;
          letter-spacing: 0.5px;
        }
        .illustration-container {
          max-width: 260px;
          margin-left: 2rem;
          margin-top: 0.5rem;
          user-select: none;
          flex-shrink: 0;
        }
        .illustration-container img {
          width: 100%;
          display: block;
          border-radius: 8px;
          background: #f9f9f9;
        }
        @media (max-width: 900px) {
          .data-obat-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 1.5rem;
          }
          .illustration-container {
            margin-left: 0;
            max-width: 100%;
            width: 220px;
            align-self: center;
          }
        }
        @media (max-width: 650px) {
          .data-obat-header {
            flex-direction: column;
            align-items: stretch;
            gap: 1.2rem;
          }
          .data-obat-summary-box {
            margin-top: 18px;
            padding: 1rem 1rem;
            min-width: 0;
          }
          .illustration-container {
            margin-left: 0;
            max-width: 100%;
            width: 180px;
            align-self: center;
          }
        }

        /* Search and filter container */
        .search-filter {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2rem;
          max-width: 100%;
          flex-wrap: wrap;
        }
        .search-container {
          position: relative;
          flex-grow: 1;
          min-width: 250px;
        }
        .search-container input {
          width: 100%;
          font-size: 14px;
          padding: 0.55rem 2.5rem 0.55rem 1rem;
          border-radius: 9999px;
          border: 1px solid #d1d5db;
          outline-offset: 2px;
          outline-color: transparent;
          transition: outline-color 0.15s ease-in-out;
        }
        .search-container input:focus {
          outline-color: #3b62f6;
          border-color: #3b62f6;
        }
        .search-container svg {
          position: absolute;
          right: 1rem;
          top: 50%;
          transform: translateY(-50%);
          width: 18px;
          height: 18px;
          stroke: #9ca3af;
          pointer-events: none;
        }
        button.filter-btn {
          background: white;
          border: 1px solid #a1a7b8;
          padding: 0.45rem 1rem;
          font-weight: 600;
          font-size: 14px;
          border-radius: 9999px;
          cursor: pointer;
          transition: background 0.2s ease-in-out, border-color 0.2s ease-in-out;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #374151;
          white-space: nowrap;
          user-select: none;
        }
        button.filter-btn:hover {
          background: #f0f3ff;
          border-color: #3b62f6;
          color: #3b62f6;
        }
        button.filter-btn svg {
          width: 18px;
          height: 18px;
          stroke: #374151;
          transition: stroke 0.2s ease-in-out;
        }
        button.filter-btn:hover svg {
          stroke: #3b62f6;
        }

        /* Medicine list container */
        .medicine-list {
          border-top: 1px solid #e4e7f1;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        /* Single medicine row */
        .medicine-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid #e4e7f1;
          padding: 0.5rem 0;
          gap: 1rem;
        }
        .medicine-info {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex-grow: 1;
          min-width: 0;
        }
        .medicine-icon {
          min-width: 48px;
          min-height: 48px;
          border-radius: 50%;
          background: #3b62f6;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .medicine-icon svg {
          width: 20px;
          height: 20px;
          stroke: white;
        }
        .medicine-text {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }
        .medicine-text strong {
          font-weight: 600;
          font-size: 15px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 180px;
          user-select: text;
        }
        .medicine-text small {
          font-size: 13px;
          color: #6b7280;
          line-height: 1.15;
          margin-top: 2px;
          user-select: none;
        }

        .buttons {
          display: flex;
          gap: 0.75rem;
          flex-shrink: 0;
          flex-wrap: nowrap;
        }
        .btn-primary {
          background: #3b62f6;
          border-radius: 24px;
          padding: 0.5rem 1.25rem;
          color: white;
          border: none;
          font-weight: 600;
          font-size: 13px;
          cursor: pointer;
          white-space: nowrap;
          transition: background 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
        }
        .btn-primary:hover {
          background: #2d4eeb;
          box-shadow:
            0 0 10px 2px rgb(59 98 246 / 0.5);
        }

        /* Dropdown filter */
        .filter-dropdown {
          position: absolute;
          top: 110%;
          left: 0;
          width: 260px;
          background: #fff;
          border: 1px solid #e5e7eb;
          border-radius: 16px;
          box-shadow: 0 4px 24px rgba(0,0,0,0.08);
          z-index: 20;
          padding: 0;
          margin-top: 0.2rem;
        }
        .filter-dropdown-list {
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .filter-dropdown-list li {
          padding: 1rem 1.2rem;
          border-bottom: 1px solid #ededed;
          font-size: 1rem;
          color: #222;
          cursor: pointer;
          background: #fff;
          transition: background 0.13s;
        }
        .filter-dropdown-list li:last-child {
          border-bottom: none;
        }
        .filter-dropdown-list li.active,
        .filter-dropdown-list li:hover {
          background: #f5f7ff;
          color: #2563eb;
        }

        @media (max-width: 650px) {
          header {
            flex-wrap: wrap;
            height: auto;
            gap: 1rem;
          }
          main {
            margin: 1rem auto 3rem;
            padding: 0 0.5rem;
          }
          .data-obat-header {
            flex-direction: column;
            margin-bottom: 1.5rem;
            gap: 1rem;
          }
          .illustration-container {
            margin-left: 0;
            max-width: 100%;
            width: 280px;
            align-self: center;
          }
          .medicine-text strong {
            max-width: 120px;
          }
          .search-filter {
            flex-direction: column;
            align-items: stretch;
            gap: 1rem;
          }
          .buttons {
            flex-wrap: wrap;
            gap: 0.5rem;
          }
          .btn-primary {
            width: 100%;
            text-align: center;
          }
          .medicine-row {
            flex-direction: column;
            align-items: flex-start;
            padding: 0.75rem 0;
          }
          .medicine-info {
            gap: 0.75rem;
          }
        }
      `}</style>

      {/* HEADER */}
      <div className="header-obat-bg">
        <nav className="navbar-obat">
          <div
            className="navobat-left"
            onClick={() => router.push("/smartschool")}
            tabIndex={0}
            style={{ userSelect: "none" }}
            role="button"
            aria-label="Kembali ke Beranda"
            onKeyDown={e => { if (e.key === "Enter" || e.key === " ") router.push("/smartschool"); }}
          >
            <img src="/img/ss-logo-white.png" width={36} height={36} alt="Logo" />
          </div>
          <ul className="navobat-menu">
            <li><a href="/smartschool" className="navobat-link">Beranda</a></li>
            <li><a href="/smartschool/pengajuan-obat" className="navobat-link active">Pengajuan Obat</a></li>
            <li><a href="/smartschool/pengembalian-obat" className="navobat-link">Pengembalian Obat</a></li>
          </ul>
        </nav>
      </div>

      <main>
        <section className="data-obat-header" aria-label="Data Obat Summary">
          <div style={{flex: 1, minWidth: 0}}>
            <div className="text">Data Obat</div>
            <div className="data-obat-summary-box">
              <div className="data-obat-summary-label">Jumlah Obat Yang Tersedia</div>
              <div className="data-obat-summary-value">
                {loading ? "..." : jumlahObat}
              </div>
            </div>
          </div>
          <div className="illustration-container" aria-hidden="true">
            <img
              src="/img/sample-obat-header.png"
              alt="Illustration of a doctor sitting at a desk with prescription notes and medicine bottles in a bright office"
              onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/6a120040-79ce-48c2-b508-e8f60ac01e26.png'; }}
            />
          </div>
        </section>

        <section className="search-filter" aria-label="Search and filter medicine">
          <div className="search-container">
            <input
              aria-label="Cari Nama Obat"
              type="search"
              placeholder="Cari Nama Obat"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <svg aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" >
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>
          <div style={{ position: "relative" }} ref={filterRef}>
            <button
              className="filter-btn"
              aria-label="Filter button"
              type="button"
              onClick={() => setFilterOpen((v) => !v)}
              style={{ minWidth: 120 }}
            >
              <svg aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" >
                <path d="M3 4h18M7 12h10M11 20h2" />
              </svg>
              {jenisFilter ? jenisFilter : "Filter"}
            </button>
            {filterOpen && (
              <div className="filter-dropdown">
                <ul className="filter-dropdown-list">
                  <li
                    className={!jenisFilter ? "active" : ""}
                    onClick={() => {
                      setJenisFilter("");
                      setFilterOpen(false);
                    }}
                  >
                    Semua Jenis
                  </li>
                  {jenisOptions.map((jenis) => (
                    <li
                      key={jenis}
                      className={jenisFilter === jenis ? "active" : ""}
                      onClick={() => {
                        setJenisFilter(jenis);
                        setFilterOpen(false);
                      }}
                    >
                      {jenis}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        <section className="medicine-list" aria-label="Daftar obat">
          {loading ? (
            <p style={{ color: "#6b7280" }}>Memuat data...</p>
          ) : filteredMedicines.length === 0 ? (
            <p style={{ color: "#6b7280" }}>Tidak ada obat ditemukan.</p>
          ) : (
            filteredMedicines.map((med) => (
              <article key={med.id} className="medicine-row" tabIndex={0} aria-label={`Obat ${med.nama_obat}`}>
                <div className="medicine-info">
                  <div className="medicine-icon" aria-hidden="true">
                    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" >
                      <rect width="14" height="10" x="5" y="7" rx="1" ry="1" />
                      <path d="M12 7v10M9 7v10M15 7v10" />
                    </svg>
                  </div>
                  <div className="medicine-text">
                    <strong>{med.nama_obat}</strong>
                    <small>Jenis Obat : {med.jenis_obat}</small>
                    <small>Jumlah : {med.jumlah}</small>
                  </div>
                </div>
                <div className="buttons">
                  <button
                    className="btn-primary"
                    type="button"
                    aria-label={`Ajukan Permintaan untuk ${med.nama_obat}`}
                    onClick={() => handleAjukanPermintaan(med.id)}
                  >
                    Ajukan Permintaan
                  </button>
                  <button
                    className="btn-primary"
                    type="button"
                    aria-label={`Ajukan Pinjaman untuk ${med.nama_obat}`}
                    onClick={() => handleAjukanPeminjaman(med.id)}
                  >
                    Ajukan Pinjaman
                  </button>
                </div>
              </article>
            ))
          )}
        </section>
      </main>
      <ModalPermintaanObat
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmitPermintaan}
        obatOptions={medicines}
        {...(selectedObatId ? { defaultObat1: selectedObatId } : {})}
      />
      <ModalPeminjamanObat
        open={modalPeminjamanOpen}
        onClose={() => setModalPeminjamanOpen(false)}
        onSubmit={handleSubmitPeminjaman}
        obatOptions={medicines}
        {...(selectedObatIdPeminjaman ? { defaultObat1: selectedObatIdPeminjaman } : {})}
      />
      <ModalSuccessObat
        open={successOpen}
        message={successMessage}
        onClose={() => {
          setSuccessOpen(false);
          router.push("/smartschool/pengajuan-obat");
        }}
      />
    </>
  );
}
