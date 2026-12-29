import './DashboardPage.css'

const stats = [
  { label: 'Pengunjung', value: '4.286', note: '↑ 12,4% vs bulan lalu' },
  { label: 'Klik Play Store', value: '—', note: 'Aplikasi belum tersedia' },
  { label: 'Pesan baru', value: '8', note: '3 menunggu balasan' },
  { label: 'Rating rata-rata', value: '4,6 / 5', note: '246 tanggapan' },
]

const visitors = [35, 60, 42, 100, 92, 70, 122, 108, 145, 152, 120, 180, 155, 195,
  140, 160, 205, 198, 232, 178, 220, 215, 255, 230, 270, 248, 285, 265, 305]

// ubah angka menjadi titik koordinat grafik (lebar 300, tinggi 100)
const points = visitors
  .map((v, i) => `${(i / (visitors.length - 1)) * 300},${100 - (v / 320) * 100}`)
  .join(' ')

const sentiments = [
  { label: 'Positif', total: 183, color: '#c2410c' },
  { label: 'Netral', total: 42, color: '#f8b26a' },
  { label: 'Negatif', total: 21, color: '#92786a' },
]

const messages = [
  { name: 'Gusti Sang Fajar', subject: 'Cara undang anggota keluarga', date: '28 Jun 2026', status: 'Baru' },
  { name: 'Ilyoso', subject: 'Batas belanja bulanan', date: '27 Jun 2026', status: 'Dibaca' },
  { name: 'Aspahhh', subject: 'Status rilis aplikasi', date: '26 Jun 2026', status: 'Selesai' },
]

export default function DashboardPage() {
  return (
    <div className="dash">
      <div>
        <h1>Dashboard</h1>
        <small>Ringkasan kinerja website dan aktivitas terbaru.</small>
      </div>

      <h2>Ikhtisar kinerja</h2>
      <div className="stats">
        {stats.map((s) => (
          <div className="card" key={s.label}>
            <small>{s.label}</small>
            <strong>{s.value}</strong>
            <em>{s.note}</em>
          </div>
        ))}
      </div>

      <div className="charts">
        <div className="card chart-line">
          <h2>Pengunjung 30 hari</h2>
          <small>Jumlah kunjungan per hari</small>
          <svg viewBox="0 0 300 100" preserveAspectRatio="none" role="img" aria-label="Grafik pengunjung naik">
            <polygon points={`0,100 ${points} 300,100`} fill="#ffe8d1" />
            <polyline points={points} fill="none" stroke="#c2410c" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
          <small>1 Jun sampai 30 Jun</small>
        </div>

        <div className="card chart-donut">
          <h2>Sentimen pengguna</h2>
          <small>246 tanggapan periode ini</small>
          <div className="donut-row">
            <div className="donut" />
            <ul>
              {sentiments.map((s) => (
                <li key={s.label}>
                  <span><span style={{ color: s.color }}>●</span> {s.label}</span>
                  <b>{s.total}</b>
                </li>
              ))}
            </ul>
          </div>
          <small>Tim pengembang hanya melihat ringkasannya.</small>
        </div>
      </div>

      <h2>Pesan terbaru</h2>
      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>Nama</th>
              <th>Subjek</th>
              <th>Tanggal</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {messages.map((m) => (
              <tr key={m.name}>
                <td><b>{m.name}</b></td>
                <td>{m.subject}</td>
                <td>{m.date}</td>
                <td><span className={`status ${m.status}`}>{m.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}