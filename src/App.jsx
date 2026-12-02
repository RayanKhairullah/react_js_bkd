import { useState, useEffect } from 'react'
import './App.css'

function DaftarNama({ names }) {
  return (
    <div>
      <h2>Daftar Nama</h2>
      <ul>
        {names.map((nama, index) => (
          <li key={index}>{nama}</li>
        ))}
      </ul>
    </div>
  )
}

function TombolAlert() {
  const handleClick = () => {
    alert('Hallo React')
  }

  return <button onClick={handleClick}>Klik Saya</button>
}

function BadgeStatus() {
  const [isLogin, setIsLogin] = useState(false)

  {/* conditional rendering 1: Statement if / else --> sebelum return*/}
//   if (isLogin) {
//   return <span>Sudah login</span>
//      }
//   return <span>Belum Login</span>
  
  return (
    <div style={{ marginTop: '16px' }}>
      <h2>Status Login</h2>
      <span
        style={{
          padding: '4px 10px',
          borderRadius: '6px',
          color: '#fff',
          backgroundColor: isLogin ? '#16a34a' : '#dc2626',
          marginRight: '10px',
        }}
      >
        {isLogin ? 'Sudah login' : 'Belum Login'}
      </span>
      {/* conditional rendering 2: Ternary Operator -> langsung di dalam JSX:*/}
      <button onClick={() => setIsLogin((prev) => !prev)}>
        {isLogin ? 'Logout' : 'Login'}
      </button>
    </div>
  )
}

function UserCard() {
  const [user, setUser] = useState({
    nama: 'Rayan Sudah Dewasa',
    email: 'rayan@example.com',
  })

  const ubahNama = () => {
    setUser((prev) => ({
      ...prev,
      nama: 'Rayun Sudah Dewasa',
    }))
  }

  return (
    <div
      style={{
        margin: '16px auto',
        padding: '16px',
        border: '1px solid #ccc',
        borderRadius: '8px',
        maxWidth: '320px',
      }}
    >
      <h2>Card User</h2>
      <p><strong>Nama:</strong> {user.nama}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <button onClick={ubahNama}>Ubah Nama Saja</button>
    </div>
  )
}

function SapaPengguna({ nama }) {
  return (
    <p>
      Halo, <strong>{nama}</strong>! (dikirim melalui props)
    </p>
  )
}

function App() {
  const daftarNama = ['Budi', 'Siti', 'Andi', 'Rina', 'Dewi']

  useEffect(() => {
    document.title = 'React Test - BKD Bengkulu'
  }, [])

  return (
    <main style={{ padding: '24px', fontFamily: 'sans-serif' }}>
      <h1>React Test</h1>
      <SapaPengguna nama="Rayan" />
      <TombolAlert />
      <DaftarNama names={daftarNama} />
      <BadgeStatus />
      <UserCard />
    </main>
  )
}

export default App
