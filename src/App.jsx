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

function App() {
  const daftarNama = ['Rayan', 'Rayun', 'Yusup', 'Ucup', 'Rara']

  return (
    <main style={{ padding: '24px', fontFamily: 'sans-serif' }}>
      <h1>React Test</h1>
      <TombolAlert />
      <DaftarNama names={daftarNama} />
    </main>
  )
}

export default App
