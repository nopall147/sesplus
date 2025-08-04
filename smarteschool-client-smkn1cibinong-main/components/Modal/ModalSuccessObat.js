import React from "react";

export default function ModalSuccessObat({ open, onClose, message = "Peminjaman Obat Berhasil" }) {
  if (!open) return null;
  return (
    <div className="modal-success-backdrop">
      <div className="modal-success-content">
        <div className="modal-success-icon">
          <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
            <circle cx="60" cy="60" r="56" fill="#3f80ff" />
            <path d="M40 62l14 14 26-30" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          </svg>
        </div>
        <div className="modal-success-title">{message}</div>
        <div className="modal-success-desc">Tunjukkan Bukti peminjaman ini kepada petugas uks</div>
        <button className="modal-success-btn" onClick={onClose}>Kembali ke beranda</button>
      </div>
      <style jsx>{`
        .modal-success-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.08);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .modal-success-content {
          background: #fff;
          border-radius: 24px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.13);
          padding: 3rem 2.5rem 2.5rem 2.5rem;
          min-width: 340px;
          max-width: 95vw;
          text-align: center;
        }
        .modal-success-icon {
          margin-bottom: 1.5rem;
        }
        .modal-success-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #2563eb;
          margin-bottom: 0.5rem;
        }
        .modal-success-desc {
          color: #333;
          font-size: 1.05rem;
          margin-bottom: 2rem;
        }
        .modal-success-btn {
          background: linear-gradient(90deg, #2580e8 0%, #2d5fd7 100%);
          color: #fff;
          border: none;
          border-radius: 9999px;
          padding: 0.7rem 2.5rem;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(37,128,232,0.13);
          transition: background 0.18s;
        }
        .modal-success-btn:hover {
          background: linear-gradient(90deg, #2d5fd7 0%, #2580e8 100%);
        }
        @media (max-width: 500px) {
          .modal-success-content {
            padding: 2rem 1rem 1.5rem 1rem;
            min-width: unset;
          }
        }
      `}</style>
    </div>
  );
}
