import AudioPlayer from "../AudioPlayer/AudioPlayer"

const SoalIsianPratinjau = ({ activeSoalUjian }) => {

  return (
    <div>

      {
        activeSoalUjian?.soal?.audio && (
          <div>
            <AudioPlayer src={activeSoalUjian?.soal?.audio} />
          </div>
        )
      }
      <h6 className="fs-18-ss fw-bold color-dark me-4 mb-4">
          Pertanyaan
        </h6>
      <div className="content-soal mb-4" dangerouslySetInnerHTML={{ __html: activeSoalUjian?.soal?.pertanyaan || activeSoalUjian?.pertanyaan }} />

      <div className="mb-4">
        <h6 className="fs-18-ss fw-bold color-dark me-4 mb-4">
          Pembahasan
        </h6>
        <div className="konten-pembahasan-soal" dangerouslySetInnerHTML={{ __html: activeSoalUjian?.soal?.pembahasan || activeSoalUjian?.pembahasan }} />
      </div>

      <h6 className="fs-18-ss fw-bold color-dark me-4 mb-4">
        Jawaban
      </h6>
      <div className="konten-pembahasan-soal" dangerouslySetInnerHTML={{ __html: activeSoalUjian?.soal?.jawabanBenar || activeSoalUjian?.jawabanBenar }} />
    </div>
  )
}

export default SoalIsianPratinjau 