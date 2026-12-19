import {useState} from 'react'
import {Minus, Plus} from 'lucide-react'

const format = value => 'Rp'+value.toLocaleString('id-ID')
function SplitExample(){
  const [people,setPeople]=useState(3)
  const subtotal = Math.floor(100000/people)
  const remainder = 100000 % people
  return <>
    <h3>Coba bagi Rp100.000</h3>
    <div className="stepper">
      <button className="icon" aria-label="Kurangi peserta" disabled={people===2} onClick={()=>setPeople(people-1)}><Minus/></button>
      <b>{people} orang</b>
      <button className="icon" aria-label="Tambah peserta" disabled={people===7} onClick={()=>setPeople(people+1)}><Plus/></button>
    </div>
    <div aria-live="polite">
      <p>{remainder ? remainder+' orang pertama × '+format(subtotal+1)+' + '+(people-remainder)+' orang × '+format(subtotal) : people+' orang × '+format(subtotal)} = Rp100.000</p>
      <small>{remainder?'Sisa '+format(remainder)+' dibagikan Rp1 per orang, sesuai urutan.':'Pas. Tidak ada sisa pembulatan.'}</small>
    </div>
  </>
}

function Choices({labels,index,choose}) {
  return <div className="choices">
    {labels.map((label,i)=><button key={label} aria-pressed={index===i} onClick={()=>choose(i)}>{label}</button>)}
  </div>
}

function SurveyExample(){
  const [mode,setMode]=useState(0)
  const states=[
    ['Belum ada pertanyaan tambahan','Tidak ada yang perlu dihitung. Periksa konfigurasi formulir acara.'],
    ['Sudah ada pertanyaan, belum ada jawaban','120 peserta terdaftar. Belum ada jawaban yang tersimpan untuk pertanyaan ini.'],
    ['Jawaban ada, grafik tetap kosong','Periksa apakah identitas pertanyaan pada jawaban cocok dengan yang diminta grafik.'],
  ]
  return <>
    <h3>120 pendaftar, tiga alasan grafik kosong</h3>
    <Choices labels={['Tanpa pertanyaan','Tanpa jawaban','Data tak cocok']} index={mode} choose={setMode}/>
    <div aria-live="polite"><p>{states[mode][0]}</p><small>{states[mode][1]}</small></div>
  </>
}

function CatalogExample(){
  const [clicks,setClicks]=useState(0)
  return <>
    <h3>Satu kunjungan bisa menghasilkan banyak klik</h3>
    <Choices labels={['Klik Shopee','Klik Tokopedia']} choose={()=>setClicks(c=>c+1)}/>
    <p aria-live="polite">1 kunjungan · {clicks} klik · Jumlah transaksi belum diketahui</p>
    <small>Simulasi lokal. Toko tidak dibuka dan klik tidak dikirim.</small>
    <button className="reset" onClick={()=>setClicks(0)}>Ulangi</button>
  </>
}

function MapExample(){
  const [risk,setRisk]=useState(20)
  const [budget,setBudget]=useState(0)
  // Demo fixed at 500m (80/100 access) and a compatible land use.
  const score=32+(100-risk)*.3+20+(budget?0:10)
  return <>
    <h3>Apa yang mengubah skor petak?</h3>
    <small>Contoh dengan jarak fasilitas 500 m dan penggunaan lahan yang sesuai.</small>
    <Choices labels={['Anggaran cukup','Di atas anggaran']} index={budget} choose={setBudget}/>
    <label>Area yang beririsan dengan risiko · {risk}%
      <input type="range" step="10" value={risk} onChange={e=>setRisk(Number(e.target.value))} min="0" max="100"/>
    </label>
    <p aria-live="polite">Skor {score}/100</p>
    <small>Akses 32 + lingkungan {(100-risk)*.3} + penggunaan 20 + anggaran {budget?0:10}</small>
  </>
}

const demos={patungin:SplitExample, yorindo:SurveyExample, forkaqy:CatalogExample, 'plot-twist':MapExample}
export default function Example({id}){
  const Demo=demos[id]
  if(!Demo) return null
  return <div className="example"><div className="eyebrow">Simulasi interaktif</div><Demo/></div>
}
