import { useState } from "react";
// import './Login.css'; // <-- Buka komentar ini di proyek lokal Anda

export default function LoginForm({ onBack, onSuccess }) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    // Validasi kosong
    if (!email.trim() || !password.trim()) {
      setError("Email dan password wajib diisi!");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const result = await response.json();

      if (response.ok) {
        // Simpan token & data user ke localStorage
        localStorage.setItem("token", result.token);
        localStorage.setItem("user", JSON.stringify(result.user));
        onSuccess(); // ← pindah ke halaman berikutnya
      } else {
        setError(result.error || "Email atau password salah!");
      }
    } catch (err) {
      setError("Tidak dapat terhubung ke server. Pastikan backend aktif!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      {/* DI PROYEK LOKAL: Hapus tag <style> ini dan pindahkan isinya ke file Login.css
       */}
      <style>{`
        .login-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          width: 100%;
          padding: 0 5%;
          box-sizing: border-box;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
          
          /* Background Biru Grid Sesuai Gambar */
          background-color: #000066; 
          background-image: 
            linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px), 
            linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px);
          background-size: 50px 50px;
          position: relative;
          overflow: hidden;
        }

        /* Dekorasi Segitiga Transparan Sesuai Gambar */
        .bg-triangle {
          position: absolute;
          width: 0;
          height: 0;
          border-style: solid;
          opacity: 0.05;
          pointer-events: none;
        }
        .triangle-1 {
          border-width: 0 150px 250px 150px;
          border-color: transparent transparent #ffffff transparent;
          top: 15%;
          left: 5%;
          transform: rotate(-30deg);
        }
        .triangle-2 {
          border-width: 0 200px 300px 200px;
          border-color: transparent transparent #ffffff transparent;
          bottom: -5%;
          right: 15%;
          transform: rotate(20deg);
        }

        .login-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          max-width: 1100px;
          gap: 40px;
          z-index: 1;
        }

        @media (max-width: 768px) {
          .login-content {
            flex-direction: column;
            justify-content: center;
          }
          .login-text-section {
            text-align: center;
            margin-bottom: 30px;
          }
        }

        .login-text-section {
          color: #ffffff;
          flex: 1;
        }

        .login-greeting {
          font-size: 1.5rem;
          font-weight: 700;
          margin: 0;
        }

        .login-title {
          font-size: 4rem;
          font-weight: 900;
          line-height: 1.1;
          margin: 0 0 15px 0;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .login-subtitle {
          font-size: 1.1rem;
          font-weight: 400;
          color: #94a3b8;
          max-width: 350px;
          margin: 0;
          line-height: 1.5;
        }

        .login-card {
          background-color: #ffffff;
          border-radius: 12px;
          padding: 40px 35px;
          width: 100%;
          max-width: 420px;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
        }

        .login-back-button {
          background: none;
          border: none;
          color: #64748b;
          font-size: 0.85rem;
          font-weight: 700;
          cursor: pointer;
          padding: 0;
          margin-bottom: 30px;
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .login-card-title {
          font-size: 1.75rem;
          font-weight: 900;
          color: #0f172a;
          margin: 0 0 5px 0;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .login-card-subtitle {
          font-size: 0.75rem;
          font-weight: 700;
          color: #94a3b8;
          letter-spacing: 2px;
          margin: 0 0 35px 0;
          text-transform: uppercase;
        }

        .login-input-group {
          margin-bottom: 20px;
          text-align: left;
        }

        .login-label {
          display: block;
          font-size: 0.75rem;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 8px;
        }

        .login-input-wrapper {
          position: relative;
        }

        .login-input {
          width: 100%;
          padding: 14px 15px;
          background-color: #f8fafc;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          font-size: 0.95rem;
          color: #0f172a;
          box-sizing: border-box;
          outline: none;
          transition: all 0.2s;
        }

        .login-input::placeholder {
          color: #94a3b8;
        }

        .login-input:focus {
          border-color: #94a3b8;
          background-color: #ffffff;
          box-shadow: 0 0 0 3px rgba(204, 255, 0, 0.2);
        }

        .login-eye-button {
          position: absolute;
          right: 15px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: #64748b;
          cursor: pointer;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .login-submit-button {
          width: 100%;
          background-color: #ccff00; /* Warna kuning neon */
          color: #000000;
          font-weight: 800;
          font-size: 1rem;
          padding: 16px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          margin-top: 15px;
          transition: background-color 0.2s, transform 0.1s;
        }

        .login-submit-button:hover {
          background-color: #b3e600;
        }
        
        .login-submit-button:active {
          transform: scale(0.98);
        }
      `}</style>

      {/* Background Segitiga */}
      <div className="bg-triangle triangle-1"></div>
      <div className="bg-triangle triangle-2"></div>

      <div className="login-content">
        {/* Bagian Teks Kiri */}
        <div className="login-text-section">
          <p className="login-greeting">Hi,</p>
          <h1 className="login-title">
            HELLO AGAIN,
            <br />
            LANZER!
          </h1>
          <p className="login-subtitle">
            Sign in to manage your projects and stay on track.
          </p>
        </div>

        {/* Bagian Kartu Kanan */}
        <div className="login-card">
          <button onClick={onBack} className="login-back-button">
            &larr; Back
          </button>

          <h2 className="login-card-title">IDENTIFY_SELF</h2>
          <p className="login-card-subtitle">WELCOME BACK, LANZER</p>

          <div className="login-input-group">
            <label className="login-label">USERNAME / EMAIL *</label>
            <div className="login-input-wrapper">
              <input
                type="text"
                className="login-input"
                placeholder="jacqueline@binus.ac.id"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="login-input-group">
            <label className="login-label">PASSWORD *</label>
            <div className="login-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                className="login-input"
                placeholder="password123"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              />
              <button
                type="button"
                className="login-eye-button"
                onClick={() => setShowPassword(!showPassword)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                >
                  <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z" />
                  <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z" />
                </svg>
              </button>
            </div>
          </div>

          <button
            className="login-submit-button"
            onClick={handleLogin}
            disabled={isLoading}
          >
            {isLoading ? "Loading..." : "Login"}
          </button>
        </div>
      </div>
    </div>
  );
}
