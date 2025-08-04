import client from "./ApiClient";

/* ==== OBAT STOCK ENDPOINTS ==== */

// Ambil semua stok obat
export const getObatStocks = (params) => {
  return client("obat", { params });
};

// Tambah stok obat
export const postObatStock = (body) => {
  return client("obat", {
    body,
    method: "POST",
  });
};

// Edit stok obat (update)
export const editObatStock = (body, id) => {
  return client(`obat/${id}`, {
    method: "PUT",
    body,
  });
};

// Hapus stok obat
export const deleteObatStock = (id) => {
  return client(`obat/${id}`, {
    method: "DELETE",
  });
};


/* ==== OBAT REQUEST ENDPOINTS ==== */

// Ambil semua pengajuan obat
export const getObatRequests = (params) => {
  return client("obat-requests", { params });
};

// Ajukan permintaan obat baru
export const postObatRequest = (body) => {
  return client("obat-requests", {
    body,
    method: "POST",
  });
};

// Update permintaan obat
export const editObatRequest = (body, id) => {
  return client(`obat-requests/${id}`, {
    method: "PUT",
    body,
  });
};
