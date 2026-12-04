import React from "react";
import { NavLink } from "react-router-dom";

import ttdyy from "../../../Image/Osis/ttd yy.png";
import ttd_BuRachel from "../../../Image/Osis/ttd BuRachel.png";
import ttd_buOP from "../../../Image/Osis/ttd BuOP.png";

// Component
import Nav from "../../../Component/Nav/Nav";
import Footer from "../../../Component/Footer/Footer";
import SeleksiGrid from "../../../Component/Osis/SeleksiGrid";

const PesertaTOS = () => {
  return (
    <div>
      <Nav />
      <div className="mx-auto mt-28">
        <h1 className="m-3 text-3xl font-black text-center sm:text-4xl md:text-5xl xl:text-5xl">
          Tutorial For Others by Smukiers (TOSxSAG)
        </h1>

        <div className="flex flex-col items-center mt-3 text-sm sm:text-lg">
          <p className="w-3/5 text-center">
            Setelah melalui tahap wawancara dan microteaching pada 4–10 November
            serta proses seleksi pada 1–3 Desember, berikut adalah daftar nama
            murid yang resmi terpilih menjadi anggota TOS:
          </p>
        </div>
        <SeleksiGrid
          title=""
          content={[
            [1, "Abigail Gunawan", "X1"],
            [2, "Elisa Jean Walangitang", "X2"],
            [3, "Joanna Phang", "X2"],
            [4, "Michelle Angelina", "X2"],
            [5, "Fionna Estelyccia Purwanto", "X3"],
            [6, "Michella Valerie Gan", "X3"],
            [7, "Caitlyn Annabelle Tambunan", "X4"],
            [8, "Emeline Rosary Siaw", "X4"],
            [9, "Odeleya Sincere Kurniawan", "X4"],
            [10, "Maria Joanna Husin", "X5"],
            [11, "Nathanael Melvin", "X5"],
            [12, "Grand Shallomita Harefa", "X7"],
            [13, "Jordan Yap", "X7"],
            [14, "Justin Lawrence The", "X7"],
            [15, "Madeline Liu", "X7"],
            [16, "Alysha Callista Irwandi", "X9"],
            [17, "Angelica Naomi Antony", "X9"],
            [18, "Beatrice Hannah Salim", "X9"],
            [19, "Gracelyn Quinn Effendi", "X9"],
            [20, "Charlene Angelina Tan", "XI-1"],
            [21, "Felix Susanto Herdi", "XI-1"],
            [22, "Valerie Rachel Gunadi", "XI-1"],
            [23, "Audrey Valencia Sutjipto", "XI-2"],
            [24, "Stevia Sufriady", "XI-2"],
            [25, "Jennifer Olivia Chang", "XI-4"],
            [26, "Lie Sharonia Belle", "XI-4"],
            [27, "Lionell Austin Hermando", "XI-4"],
            [28, "Zoey Chen", "XI-4"],
            [29, "Barbara Queen Adrienne", "XI-5"],
            [30, "Christa Jade Widjaya", "XI-5"],
            [31, "Edbert Derris Leman", "XI-6"],
            [32, "Celine Huang", "XI-7"],
            [33, "Beatricia Allegra Pratomo", "XI-8"],
            [34, "Gracia Tiffany Wirawan", "XI-8"],
            [35, "Michelle Christina Nursiman", "XI-8"],
            [36, "Fernysia Edbert Samsie", "XI-9"],
            [37, "Madeleine Chen", "XI-9"],
            [38, "Callysta Ubrinna Sunjaya", "XI-10"],
            [39, "Gad Cebrian Fabiano Teguh", "XI-10"],
            [40, "Mudita Nimmala", "XI-10"],
          ]}
        ></SeleksiGrid>
      </div>
      <div className="flex flex-col items-center">
        <p className="text-lg font-bold">Jakarta, 2 Desember 2026</p>
        <p>⠀</p>
        <p className="text-lg font-bold mb-9">Mengetahui,</p>

        <div className="flex flex-col items-center justify-between p-6 md:flex-row space-y-14 md:space-y-0 md:space-x-20">
          <div className="flex flex-col items-center">
            <div className="mb-2 text-lg font-bold text-center">
              Wakil Kesiswaan SMAK 1 PENABUR Jakarta
            </div>
            <img
              src={ttd_buOP}
              alt="Signature of Olivia Melissa Puspitarini, S. Pd"
              className="w-auto h-20 my-2"
            />

            <div className="text-lg font-bold">
              Olivia Melissa Puspitarini, S.Pd.
            </div>
          </div>

          {/* <div className="flex flex-col items-center">
            <div className="mb-2 text-lg font-bold">PIC Kegiatan TOS</div>
            <img src={ttd_BuRachel} className="w-auto h-20 my-2" />
            <div className="text-lg font-bold">Rachel Ayu Nayunda P, S.Pd</div>
          </div> */}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PesertaTOS;
