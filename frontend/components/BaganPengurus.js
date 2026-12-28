import { Fragment } from "react";
import gaya from "./bagan.module.css";

// Inisial tanpa gelar: "H. Jamil Kasiman, S.E." menjadi "JK"
function getInisial(nama) {
  return (nama || "?")
    .split(",")[0]
    .split(/\s+/)
    .filter((kata) => kata && !/^(h|hj|drs|dr|ir|ustadz|kh)\.?$/i.test(kata))
    .slice(0, 2)
    .map((kata) => kata[0].toUpperCase())
    .join("");
}

function Kartu({ orang }) {
  return (
    <article className={`card pengurus-card ${gaya.orang}`}>
      {orang.foto ? (
        <img src={orang.foto} alt={orang.nama} className="pengurus-avatar" />
      ) : (
        <div className="pengurus-avatar" aria-hidden="true">
          {getInisial(orang.nama)}
        </div>
      )}
      <h3>{orang.nama}</h3>
      <p className="pengurus-jabatan">{orang.jabatan}</p>
      {orang.periode && (
        <p className="pengurus-periode">Periode {orang.periode}</p>
      )}
    </article>
  );
}

// Tingkat bagan: Ketua, Wakil Ketua, Sekretaris, Bendahara.
// Jabatan lain (Penasehat, Majelis, dst.) dikelompokkan di bawahnya.
function kelompokkan(pengurus) {
  const tingkat = [[], [], [], []];
  const lain = new Map();

  for (const orang of pengurus) {
    const j = (orang.jabatan || "").trim();
    const bukanInti = /majelis|bidang|seksi|bagian/i.test(j);

    if (!bukanInti && /wakil\s+ketua/i.test(j)) {
      tingkat[1].push(orang);
    } else if (!bukanInti && /sekretaris/i.test(j)) {
      tingkat[2].push(orang);
    } else if (!bukanInti && /bendahara/i.test(j)) {
      tingkat[3].push(orang);
    } else if (!bukanInti && /^ketua(\s|$)/i.test(j)) {
      tingkat[0].push(orang);
    } else {
      let grup = "Pengurus Lainnya";
      if (/penas[ei]hat/i.test(j)) grup = "Penasehat";
      else if (/majelis/i.test(j)) grup = "Majelis";

      if (!lain.has(grup)) lain.set(grup, []);
      lain.get(grup).push(orang);
    }
  }

  return {
    tingkat: tingkat.filter((baris) => baris.length > 0),
    lain,
  };
}

export default function BaganPengurus({ pengurus }) {
  const { tingkat, lain } = kelompokkan(pengurus);

  return (
    <div className={gaya.bagan}>
      {tingkat.map((baris, idx) => (
        <ul key={idx} className={gaya.tingkat}>
          {baris.map((orang) => (
            <li key={orang.id}>
              <Kartu orang={orang} />
            </li>
          ))}
        </ul>
      ))}

      {Array.from(lain.entries()).map(([grup, daftar]) => (
        <Fragment key={grup}>
          <h3 className={gaya.judulLain}>{grup}</h3>
          <ul className={gaya.lain}>
            {daftar.map((orang) => (
              <li key={orang.id}>
                <Kartu orang={orang} />
              </li>
            ))}
          </ul>
        </Fragment>
      ))}
    </div>
  );
}
