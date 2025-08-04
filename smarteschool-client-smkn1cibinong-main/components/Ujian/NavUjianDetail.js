import Navbar from "components/Shared/Navbar/Navbar";
import useUjian from "hooks/useUjian";
import React from "react";
import { FaCloudDownloadAlt, FaPlus, FaCloudUploadAlt } from "react-icons/fa";
import { AiFillFileWord, AiFillFileExcel } from "react-icons/ai";

export const NavUjianDetail = ({
  navItems,
  onChangeDropdownFilter,
  setFormData,
  initialFormData,
  nav,
}) => {
  const { detailUjianData } = useUjian();
  const { bentukSoal, ujian } = detailUjianData;
  return (
    <div
      style={{
        background: "linear-gradient(90deg, #f8fafc 0%, #e0e7ef 100%)",
        borderRadius: 18,
        boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
        padding: "24px 0 16px 0",
        marginBottom: 24,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        minHeight: 90,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "18px",
          width: "100%",
          marginBottom: 18,
        }}
      >
        {navItems.map((item) => (
          <button
            key={item.text}
            type="button"
            onClick={() => {
              // Ambil value nav dari url
              const navValue = item.url.split("nav=")[1]?.split("&")[0] || "pg";
              if (navValue !== nav) {
                // Gunakan replace agar tidak reload penuh, hanya ganti route
                window.history.replaceState(
                  {},
                  "",
                  item.url.replace(window.location.origin, "")
                );
                // Trigger event agar parent tahu nav berubah
                if (typeof onChangeDropdownFilter === "function") {
                  onChangeDropdownFilter(navValue);
                }
              }
            }}
            style={{
              color: item.active ? "#2563eb" : "#222",
              background: item.active
                ? "rgba(37,99,235,0.08)"
                : "transparent",
              fontWeight: 700,
              fontSize: 18,
              borderRadius: 12,
              padding: "10px 28px",
              boxShadow: item.active
                ? "0 2px 12px rgba(37,99,235,0.10)"
                : "none",
              textDecoration: "none",
              transition: "all 0.2s",
              border: "none",
              outline: "none",
              letterSpacing: "0.5px",
              display: "inline-block",
              position: "relative",
              cursor: item.active ? "default" : "pointer",
            }}
            disabled={item.active}
          >
            {item.text}
          </button>
        ))}
      </div>
      <div
        style={{
          display: "flex",
          gap: "16px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <button
          className="btn btn-ss btn-outline-secondary btn-outline-secondary-ss rounded-pill fw-bold color-secondary"
          data-joyride="btn-unduh-soal"
          data-bs-toggle="modal"
          data-bs-target="#downloadKartuSoal"
          style={{
            minWidth: 140,
            fontSize: 16,
            padding: "10px 22px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
            background: "#fff",
            border: "1.5px solid #e0e7ef",
          }}
        >
          <FaCloudDownloadAlt className="me-2 fs-18-ss" />
          Kartu Soal
        </button>
        <div className="dropdown dropdown-ss">
          <div
            role="button"
            id="dropdownMenuLink"
            data-bs-toggle="dropdown"
            aria-expanded="false"
            className="btn btn-ss btn-outline-secondary btn-outline-secondary-ss rounded-pill fw-bold color-secondary"
            data-joyride="btn-buat-soal"
            style={{
              minWidth: 140,
              fontSize: 16,
              padding: "10px 22px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
              background: "#fff",
              border: "1.5px solid #e0e7ef",
            }}
          >
            <FaCloudUploadAlt className="me-2 fs-18-ss" />
            Unggah Soal
          </div>
          <ul
            className="dropdown-menu dropdown-menu-ss my-1"
            aria-labelledby="dropdownMenuLink"
          >
            <li className="mb-2">
              <a
                className="dropdown-item pointer color-primary"
                data-bs-toggle="modal"
                data-bs-target="#modalUnggahSoalWord"
              >
                <AiFillFileWord className="me-2 fs-18-ss" />
                <span>Via Word</span>
              </a>
            </li>
            <li>
              <a
                className="dropdown-item pointer color-success"
                data-bs-toggle="modal"
                data-bs-target="#modalUnggahSoalExcel"
              >
                <AiFillFileExcel className="me-2 fs-18-ss" />
                <span>Via Excel</span>
              </a>
            </li>
          </ul>
        </div>
        <div className="dropdown dropdown-ss">
          <div
            role="button"
            id="dropdownMenuLink"
            data-bs-toggle="dropdown"
            aria-expanded="false"
            className="btn btn-ss btn-primary bg-gradient-primary rounded-pill shadow-primary-ss fw-bold"
            data-joyride="btn-buat-soal"
            style={{
              minWidth: 140,
              fontSize: 16,
              padding: "10px 22px",
              boxShadow: "0 2px 8px rgba(37,99,235,0.08)",
              background: "linear-gradient(90deg, #2563eb 0%, #60a5fa 100%)",
              color: "#fff",
              border: "none",
            }}
          >
            <FaPlus className="me-2" />
            Buat Soal
          </div>
          <ul
            className="dropdown-menu dropdown-menu-ss my-1"
            aria-labelledby="dropdownMenuLink"
          >
            <li>
              <a
                className="dropdown-item pointer"
                data-bs-toggle="modal"
                data-bs-target="#modalAmbilSoal"
              >
                <span>Ambil dari Bank Soal</span>
              </a>
            </li>
            <li onClick={() => setFormData(initialFormData)}>
              <a
                className="dropdown-item pointer"
                data-bs-toggle="modal"
                data-bs-target="#modalBuatSoalUjian"
              >
                <span>Buat Soal Baru</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
