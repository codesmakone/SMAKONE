import React from "react";
import { NavLink } from "react-router-dom";

import ttd_buOP from "../../../Image/Osis/ttd BuOP.png";

// Component
import Nav from "../../../Component/Nav/Nav";
import Footer from "../../../Component/Footer/Footer";
import SOCGrid from "../../../Component/Osis/SOCSeleksiGrid";

const data = [
  {
    bidang: "BPH OSIS 2027",
    members: [
      { name: "Gabrielle Angeline Stephanson (Ketua OSIS)", kelas: "XI5" },
      { name: "Jordan Yap (Wakil Ketua OSIS)", kelas: "X7" },
      { name: "Valencia Marvelle (Sekretaris 1)", kelas: "XI2" },
      { name: "Alessandra Kelly Limanto (Sekretaris 2)", kelas: "X9" },
      { name: "Charice Suryajaya (Bendahara)", kelas: "X8" },
    ],
  },
  {
    bidang: "Bidang 1",
    members: [
      { name: <b>Mike Louis Susanto Bhudiawan</b>, kelas: "XI3" },
      { name: "Odeleya Sincere Kurniawan", kelas: "X4" },
      { name: "Madeline Setiawan", kelas: "XI4" },
      { name: "Adriel Lanang Hendriyanto", kelas: "X6" },
    ],
  },
  {
    bidang: "Bidang 2",
    members: [
      { name: <b>Carmeline Japutra</b>, kelas: "XI4" },
      { name: "Florence Stephanie Janto", kelas: "XI7" },
      { name: "Jocelyn Carissa", kelas: "X8" },
      { name: "Sharleen Gowarman", kelas: "X3" },
      { name: "Agnes Jesica Miranda", kelas: "X2" },
      { name: "Raphael Arlest Krisna", kelas: "X2" },
    ],
  },
  {
    bidang: "Bidang 3",
    members: [
      { name: <b>Arabelle Soetarso</b>, kelas: "XI5" },
      { name: "Miliani Phiong", kelas: "X8" },
      { name: "Jayron Sterling Khoe", kelas: "XI4" },
    ],
  },
  {
    bidang: "Bidang 4",
    members: [
      { name: <b>Jacqueline Audrey Wijaya</b>, kelas: "XI7" },
      { name: "Faith Emanuella Rusli", kelas: "XI7" },
      { name: "Charice Sianes", kelas: "XI7" },
      { name: "Justin Lawrence The", kelas: "X7" },
      { name: "Nathanael Melvin", kelas: "X5" },
      { name: "Angelica Naomi Antony", kelas: "X9" },
    ],
  },
  {
    bidang: "Bidang 5",
    members: [
      { name: <b>Valerie Rachel Gunadi</b>, kelas: "XI1" },
      { name: "Evangeline Alexandra Nauli Parapat", kelas: "XI7" },
      { name: "Gracelyn Quinn Effendi", kelas: "X9" },
    ],
  },
  {
    bidang: "Bidang 6",
    members: [
      { name: <b>Ellanor Jovanka Huang</b>, kelas: "XI4" },
      { name: "Jerrald Clement Mackenzie", kelas: "X5" },
      { name: "Brenda Victoria Michelle Abram", kelas: "X6" },
      { name: "Morgan Alexander", kelas: "X4" },
      { name: "Fiona Valencia", kelas: "X2" },
      { name: "Nicole Tokyo Liongdra", kelas: "XI1" },
    ],
  },
  {
    bidang: "Bidang 7",
    members: [
      { name: <b>Stevianne Hanna Saerang</b>, kelas: "XI2" },
      { name: "Nicole Angeline Lunagara", kelas: "XI3" },
      { name: "Zen Ermenegeldo Nicholas", kelas: "XI3" },
      { name: "Lana Renatta Kosasih", kelas: "X2" },
      { name: "Richelle Dewey Valerie", kelas: "X9" },
    ],
  },
  {
    bidang: "Bidang 8",
    members: [
      { name: <b>Nadya Cherry Hendro</b>, kelas: "XI8" },
      { name: "Cleon Wyn Setiawan", kelas: "XI8" },
      { name: "Lionel Nathan Solaiman", kelas: "X4" },
      { name: "Ryland Irvin Liauw", kelas: "X6" },
      { name: "Alena Michaella Christabelle", kelas: "X7" },
    ],
  },
  {
    bidang: "Bidang 9",
    members: [
      { name: <b>Diego Leander</b>, kelas: "XI5" },
      { name: "Gabrielle Angelina Sugandi", kelas: "X2" },
      { name: "Alysha Callista Irwandi", kelas: "X9" },
      { name: "Richelle Liu", kelas: "XI2" },
      { name: "Fernysia Edbert Samsie", kelas: "XI9" },
    ],
  },
  {
    bidang: "Bidang 10",
    members: [
      { name: <b>Michelle Christina</b>, kelas: "XI8" },
      { name: "Keshya Cordelia", kelas: "X3" },
      { name: "Steven Warren Su", kelas: "X9" },
      { name: "Ceravine Schneider So", kelas: "XI7" },
      { name: "Jemima Lemuela Liong", kelas: "X2" },
    ],
  },
];

const Osis27 = () => {
  return (
    <div>
      <Nav />
      <div className="mx-auto mt-28">
        <h1 className="px-5 mb-20 text-2xl font-black text-center sm:text-2xl md:text-3xl xl:text-4xl sm:px-8 md:px-12">
          Hasil Seleksi Calon Pengurus OSIS 2027 SMAK 1 PENABUR Jakarta
        </h1>
        <div className="flex flex-col items-center">
          <div className="w-3/4 mb-6 text-left">
            <p>Setelah dilaksanakannya seleksi tahap:</p>
            <ul className="my-2 ml-6 list-disc">
              <li>
                <b>Berkas</b> pada{" "}
                <b>Senin, 2 November 2026 sampai 4 November 2026</b>,
              </li>
              <li>
                <b>SJT & FGD</b> pada{" "}
                <b>Senin, 9 November 2026 & Selasa, 10 November 2026</b>,
              </li>
              <li>
                <b>Wawancara</b> pada{" "}
                <b>Rabu, 18 November 2026 sampai Jumat, 20 November 2026</b>
              </li>
            </ul>
            <p>
              maka telah ditentukan siswa/siswi yang dipilih menjadi Pengurus
              OSIS SMAK 1 PENABUR Jakarta Periode 2027 sebagai berikut:
            </p>
          </div>
        </div>

        <SOCGrid data={data} />
      </div>
      <section className="max-w-3xl py-10 mx-auto font-serif leading-relaxed">
        {/* Date */}
        <p className="text-right">Jakarta, 4 Desember 2026</p>

        {/* Menyetujui */}
        <p className="mt-24 text-center">Mengetahui,</p>
        <div className="flex flex-col items-center mt-20">
          <img
            src={ttd_buOP}
            alt="Signature of Olivia Melissa Puspitarini, S. Pd"
            className="h-24 mb-4"
          />
          <p className="px-2 font-bold text-center uppercase border-b-2 border-black">
            Olivia Melissa Puspitarini, S.Pd.
          </p>
          <p className="mt-1 text-center">
            Wakil Kesiswaan SMAK&nbsp;1&nbsp;PENABUR&nbsp;Jakarta
          </p>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Osis27;
