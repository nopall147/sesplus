// components/Modal/ModalDetailObat.js
import { Modal } from "antd";
import dayjs from "dayjs";

const ModalDetailObat = ({ visible, onClose, data }) => {
  const formatDate = (date) => {
    if (!date) return "-";
    try {
      return dayjs(date).format("DD MMMM YYYY");
    } catch {
      return date;
    }
  };

  return (
    <Modal
      title={null}
      visible={visible}
      onCancel={onClose}
      footer={null}
      className="custom-modal"
      centered
    >
      <div className="p-4">
        <div className="d-flex align-items-start mb-4">
          <img
            src={data?.photo_url || "/img/sample-obat.jpg"}
            alt="obat"
            style={{
              width: 100,
              height: 100,
              borderRadius: 12,
              objectFit: "cover",
              border: "3px solid #005eff",
              marginRight: 20,
            }}
          />
          <div>
            <h4 className="fw-bold mb-1">{data?.name || "-"}</h4>
            <p className="text-muted mb-0">{data?.brand_name || "-"}</p>
          </div>
        </div>

        <div className="d-flex flex-wrap gap-4 mb-3">
          <div>
            <small className="text-muted">Tanggal Dibeli</small>
            <div className="fw-semibold">{formatDate(data?.bought_at)}</div>
          </div>
          <div>
            <small className="text-muted">Tanggal EXP</small>
            <div className="fw-semibold">{formatDate(data?.expired_at)}</div>
          </div>
          <div>
            <small className="text-muted">Jenis Obat</small>
            <div className="fw-semibold">{data?.type || "-"}</div>
          </div>
          <div>
            <small className="text-muted">Jumlah</small>
            <div className="fw-semibold">{data?.quantity || "-"}</div>
          </div>
        </div>

        <div className="mt-3">
          <small className="text-muted">Deskripsi Obat</small>
          <p className="fw-normal text-dark mt-1">
            {data?.description || "-"}
          </p>
        </div>
      </div>
    </Modal>
  );
};

export default ModalDetailObat;
