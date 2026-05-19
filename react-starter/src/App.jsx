import './App.css'

function App() {
  // 1. Variabel Perkenalan Diri
  // Kamu bisa mengubah nilainya sesuai dengan data aslimu
  const name = "Wisnu Sukmana Putra";
  const job = "Mahasiswa Teknik Informatika ";
  const birthDate = "2002-07-20"; // Pastikan menggunakan format YYYY-MM-DD

  // 3. Film Favorit menggunakan Array
  const favoriteMovies = ["Project Hail Mary", "Inception", "Interstellar"];

  // 2. Function untuk mengecek Zodiak
  const checkZodiac = () => {
    // Mengubah string tanggal menjadi objek Date bawaan JavaScript
    const date = new Date(birthDate);
    const month = date.getMonth() + 1; // getMonth() dimulai dari 0 (Januari = 0)
    const day = date.getDate();
    let zodiac = "";

    // Logika penentuan zodiak berdasarkan bulan dan tanggal
    if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) zodiac = "Aquarius";
    else if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) zodiac = "Pisces";
    else if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) zodiac = "Aries";
    else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) zodiac = "Taurus";
    else if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) zodiac = "Gemini";
    else if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) zodiac = "Cancer";
    else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) zodiac = "Leo";
    else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) zodiac = "Virgo";
    else if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) zodiac = "Libra";
    else if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) zodiac = "Scorpio";
    else if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) zodiac = "Sagittarius";
    else if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) zodiac = "Capricorn";

    // Memunculkan alert
    alert(`Berdasarkan tanggal lahir ${birthDate}, Zodiak kamu adalah: ${zodiac} 🌟`);
  };

  return (
    <div className="card-container">
      <h1>Profil Saya</h1>

      <div className="profile-info">
        <p><strong>Nama:</strong> {name}</p>
        <p><strong>Pekerjaan:</strong> {job}</p>
        <p><strong>Tanggal Lahir:</strong> {birthDate}</p>
      </div>

      <button className="zodiac-btn" onClick={checkZodiac}>
        Cek Zodiak Saya
      </button>

      <div className="movies-section">
        <h2>🎬 3 Film Favorit</h2>
        <ul>
          {/* Melakukan iterasi array untuk merender elemen <li> */}
          {favoriteMovies.map((movie, index) => (
            <li key={index}>{movie}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App