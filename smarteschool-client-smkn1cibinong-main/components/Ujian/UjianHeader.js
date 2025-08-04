import { ssURL } from "client/clientAxios";
import useUjian from "hooks/useUjian";
import React from "react";
import Link from "next/link";
import { FaChevronLeft } from "react-icons/fa";

export const UjianHeader = () => {
  const { detailUjianData } = useUjian();
  const { ujian, totalNilai } = detailUjianData;

  // Ambil semua bentuk soal dan jumlahnya
  const bentukSoalList = [
    { key: "pg", label: "Pilihan Ganda" },
    { key: "esai", label: "Isian" },
    // { key: "isian", label: "Isian" },
    { key: "pg_kompleks", label: "PG Kompleks" },
    { key: "menjodohkan", label: "Menjodohkan" },
    { key: "uraian", label: "Uraian" },
  ];

  // Calculate counts from actual soalUjian array
  const soalCounts = bentukSoalList.map((item) => {
    const count =
      ujian?.soalUjian?.filter((soal) => soal.soal?.bentuk === item.key)
        ?.length || 0;
    return {
      label: item.label,
      jumlah: count,
    };
  });

  const totalSoal = soalCounts.reduce((sum, item) => sum + item.jumlah, 0);

  return (
    <div className="row">
      {/* Header Jadwal Ujian Detail End */}
      <div className="col-md-12">
        <Link href={`${ssURL}/ujian/`}>
          <a className="text-decoration-none fw-bolder position-relative color-primary pointer">
            <FaChevronLeft />
            <span className="ms-2">Kembali</span>
          </a>
        </Link>

        <div className="card-jadwal-ujian card card-ss bg-white rounded-ss p-4 my-4">
          {/* Card Label & Option Start */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            {/* Ujian Label Start */}
            <div className="jadwal-ujian-label label-ss bg-primary text-white rounded-pill fs-12-ss me-2">
              {ujian?.tipeFormat
                ? ujian?.tipeFormat
                : "Penilaian Akhir Semester 1"}
            </div>
            {/* Ujian Label End */}
          </div>
          {/* Card Label & Option End */}
          {/* Ujian Title Start */}
          <div className="w-75 text-break">
            <h2 className="color-dark fw-black mb-4">
              {ujian?.nama} - Kelas {ujian?.tingkat}
            </h2>
          </div>
          {/* Ujian Title End */}

          {/* Ujian Info Start */}
          <div className="row mt-4">
            <div className="col-md-9 pe-2">
              <div
                className="status-info p-3 pb-md-3 pb-0 bg-soft-primary rounded-ss d-flex mb-3 mb-md-0 flex-grow-1 flex-wrap justify-content-md-start justify-content-between"
                data-joyride="informasi-ujian"
              >
                {soalCounts.map((item) => (
                  <div
                    className="status-info-items me-md-5 mb-lg-0 mb-3 p-3 p-md-0"
                    key={item.label}
                  >
                    <p className="fs-14-ss color-secondary mb-2">
                      {item.label}
                    </p>
                    <p className="fs-18-ss fw-bold color-dark m-0">
                      {item.jumlah} Soal
                    </p>
                  </div>
                ))}
                <div className="status-info-items me-md-5 mb-lg-0 mb-3 p-3 p-md-0">
                  <p className="fs-14-ss color-secondary mb-2">Total Soal</p>
                  <p className="fs-18-ss fw-bold color-dark m-0">
                    {totalSoal} Soal
                  </p>
                </div>
                <div className="status-info-items me-md-5 mb-lg-0 mb-3 p-3 p-md-0">
                  <p className="fs-14-ss color-secondary mb-2">Total Nilai</p>
                  <p className="fs-18-ss fw-bold color-dark m-0">
                    {totalNilai} Poin
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-3 ps-2">
              <button
                className="btn btn-primary btn-primary-ss rounded-ss d-flex align-items-center justify-content-lg-start justify-content-md-center justify-content-start py-3 px-4 h-100 w-100"
                data-bs-toggle="modal"
                data-bs-target="#modalPratinjauSoal"
                data-joyride="btn-pratinjau-soal"
              >
                <div className="d-flex align-items-center flex-lg-row flex-md-column flex-row ">
                  <img
                    src={`/img/icon-pratinjau.svg`}
                    alt="icon-pratinjau"
                    style={{
                      width: "50px",
                      height: "50px",
                    }}
                  />
                  <p className="m-0 text-white fw-bold px-lg-4 px-md-0 px-4 py-lg-0 py-md-2 py-0">
                    Pratinjau Soal
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Header Jadwal Ujian Detail End */}
    </div>
  );
};
