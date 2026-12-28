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

function Kartu({ orang, jabatan = orang.jabatan }) {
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
      <p className="pengurus-jabatan">{jabatan}</p>
      {orang.periode && (
        <p className="pengurus-periode">Periode {orang.periode}</p>
      )}
    </article>
  );
}

// Tingkat bagan: Ketua, Wakil Ketua, Sekretaris, Bendahara.
// Penasehat tampil di samping Ketua, tiap majelis punya cabang sendiri.
function kelompokkan(pengurus) {
  const tingkat = [[], [], [], []];
  const penasehat = [];
  const majelis = new Map();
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
    } else if (/penas[ei]hat/i.test(j)) {
      penasehat.push(orang);
    } else if (/majelis/i.test(j)) {
      // "Ketua Majelis X" dan "Anggota Majelis X" masuk cabang "Majelis X"
      const nama = j.replace(/^(ketua|anggota)\s+/i, "");
      if (!majelis.has(nama)) majelis.set(nama, { ketua: [], anggota: [] });
      const peran = /^ketua\s/i.test(j) ? "ketua" : "anggota";
      majelis.get(nama)[peran].push(orang);
    } else {
      const grup = "Pengurus Lainnya";
      if (!lain.has(grup)) lain.set(grup, []);
      lain.get(grup).push(orang);
    }
  }

  // Tanpa Ketua, Penasehat ditampilkan sebagai kelompok biasa
  const adaKetua = tingkat[0].length > 0;
  if (!adaKetua && penasehat.length > 0) lain.set("Penasehat", penasehat);

  return {
    tingkat: tingkat.filter((baris) => baris.length > 0),
    penasehat: adaKetua ? penasehat : [],
    majelis,
    lain,
  };
}

export default function BaganPengurus({ pengurus }) {
  const { tingkat, penasehat, majelis, lain } = kelompokkan(pengurus);

  return (
    <div className={gaya.bagan}>
      {tingkat.map((baris, idx) => {
        const atas = tingkat[idx - 1]?.length || 0;
        return (
          <Fragment key={idx}>
            {/* garis dari beberapa kartu di atas disatukan dulu */}
            {atas > 1 && (
              <div
                className={`${gaya.gabung} ${atas % 2 ? gaya.ganjil : ""}`}
                style={{ "--n": atas }}
                aria-hidden="true"
              />
            )}
            <ul className={gaya.tingkat}>
              {baris.map((orang, i) => {
                const samping = idx === 0 && i === 0 && penasehat.length > 0;
                return (
                  <li key={orang.id} className={samping ? gaya.puncak : ""}>
                    {samping && (
                      <aside className={`card ${gaya.penasehat}`}>
                        <h3>Penasehat</h3>
                        <ul>
                          {penasehat.map((p) => (
                            <li key={p.id}>{p.nama}</li>
                          ))}
                        </ul>
                      </aside>
                    )}
                    <Kartu orang={orang} />
                  </li>
                );
              })}
            </ul>
          </Fragment>
        );
      })}

      {majelis.size > 0 && (
        <>
          <h3 className={gaya.judulLain}>Majelis</h3>
          {Array.from(majelis.entries()).map(([nama, isi]) => (
            <div key={nama} className={gaya.cabang}>
              <h4>{nama}</h4>
              {[
                ["Ketua", isi.ketua],
                ["Anggota", isi.anggota],
              ]
                .filter(([, daftar]) => daftar.length > 0)
                .map(([peran, daftar]) => (
                  <ul key={peran} className={gaya.tingkat}>
                    {daftar.map((orang) => (
                      <li key={orang.id}>
                        <Kartu orang={orang} jabatan={peran} />
                      </li>
                    ))}
                  </ul>
                ))}
            </div>
          ))}
        </>
      )}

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