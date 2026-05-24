import { useState } from "react";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import "./ClientForm.css";

export default function ClientForm({ data, setData, onBack, onSubmitSuccess }) {
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!data.firstName.trim())
      tempErrors.firstName = "Nama depan wajib diisi!";
    if (!data.lastName.trim())
      tempErrors.lastName = "Nama belakang wajib diisi!";
    if (!data.phone.trim()) {
      tempErrors.phone = "Nomor handphone wajib diisi!";
    } else if (!/^[0-9\s+-.]{8,15}$/.test(data.phone)) {
      tempErrors.phone = "Format nomor handphone tidak valid!";
    }
    if (!data.email.trim()) {
      tempErrors.email = "Email wajib diisi!";
    } else if (!/\S+@\S+\.\S+/.test(data.email)) {
      tempErrors.email = "Format email tidak valid!";
    }
    if (!data.password) {
      tempErrors.password = "Kata sandi wajib diisi!";
    } else if (data.password.length < 6) {
      tempErrors.password = "Kata sandi minimal berisi 6 karakter!";
    }
    if (data.password !== data.confirmPassword) {
      tempErrors.confirmPassword = "Konfirmasi kata sandi tidak cocok!";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(""); 

    if (validate()) {
      setIsLoading(true);

      try {
        const response = await fetch(
          "http://localhost:5000/api/auth/register",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json", 
            },
            body: JSON.stringify({
              firstName: data.firstName,
              lastName: data.lastName,
              phone: data.phone,
              email: data.email,
              password: data.password,
              role: "CLIENT", 
            }),
          },
        );

        const result = await response.json();

        if (response.ok) {
         
          onSubmitSuccess();
        } else {
          
          setSubmitError(result.error || "Terjadi kesalahan saat pendaftaran.");
        }
      } catch (err) {
       
        setSubmitError(
          "Tidak dapat terhubung ke server backend lokal. Pastikan server Express aktif di port 5000!",
        );
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="client-layout">
    
      <div className="client-sidebar">
        <div className="z-10">
          <span className="brand-title-small">Hi,</span>
          <h2 className="brand-heading">
            WELCOME
            <br />
            LANZER!
          </h2>
          <p className="brand-subheading">
            Create your account to access the best of FreeLanZ.
          </p>
        </div>

        <div className="client-illustration-wrapper">
          <div className="client-illustration">
            <svg
              className="w-full h-full"
              viewBox="0 0 100 60"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 10h18a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H20l-6 5v-5a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4z" />
              <circle cx="58" cy="18" r="8" />
              <path d="M48 34c0-5 4-8 10-8s10 3 10 8" />
              <circle cx="28" cy="42" r="8" />
              <path d="M18 58c0-5 4-8 10-8s10 3 10 8" />
              <path d="M48 36h18a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-4l-6 5v-5a4 4 0 0 1-8-4v-8" />
            </svg>
          </div>
        </div>
        <p className="brand-footer">© 2026 FreeLanZ Platform</p>
      </div>

      
      <form onSubmit={handleSubmit} className="client-form-container">
        <div>
          <div className="header-navigation">
            <button type="button" onClick={onBack} className="btn-nav-back">
              <ArrowLeft size={16} /> Back
            </button>
          </div>

          <div className="mb-4">
            <h3 className="form-heading-title">CREATE_PROFILE</h3>
            <p className="form-heading-subtitle">FIND ELITE TALENT</p>
          </div>

          <div className="client-input-grid">
            <div className="form-grid-2col">
              <div>
                <label className="form-label">First Name *</label>
                <input
                  type="text"
                  placeholder="John"
                  value={data.firstName}
                  onChange={(e) =>
                    setData({ ...data, firstName: e.target.value })
                  }
                  className="form-input"
                  style={errors.firstName ? { borderColor: "#ef4444" } : {}}
                />
                {errors.firstName && (
                  <span className="error-message">{errors.firstName}</span>
                )}
              </div>

              <div>
                <label className="form-label">Last Name *</label>
                <input
                  type="text"
                  placeholder="Doe"
                  value={data.lastName}
                  onChange={(e) =>
                    setData({ ...data, lastName: e.target.value })
                  }
                  className="form-input"
                  style={errors.lastName ? { borderColor: "#ef4444" } : {}}
                />
                {errors.lastName && (
                  <span className="error-message">{errors.lastName}</span>
                )}
              </div>
            </div>

            <div>
              <label className="form-label">Phone Number *</label>
              <input
                type="text"
                placeholder="08xxxxxxxxxx"
                value={data.phone}
                onChange={(e) => setData({ ...data, phone: e.target.value })}
                className="form-input"
                style={errors.phone ? { borderColor: "#ef4444" } : {}}
              />
              {errors.phone && (
                <span className="error-message">{errors.phone}</span>
              )}
            </div>

            <div>
              <label className="form-label">Email *</label>
              <input
                type="email"
                placeholder="johndoe@gmail.com"
                value={data.email}
                onChange={(e) => setData({ ...data, email: e.target.value })}
                className="form-input"
                style={errors.email ? { borderColor: "#ef4444" } : {}}
              />
              {errors.email && (
                <span className="error-message">{errors.email}</span>
              )}
            </div>

            <div className="form-grid-2col">
              <div>
                <label className="form-label">Password *</label>
                <div className="password-input-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={data.password}
                    onChange={(e) =>
                      setData({ ...data, password: e.target.value })
                    }
                    className="form-input"
                    style={
                      errors.password
                        ? { borderColor: "#ef4444", paddingRight: "2rem" }
                        : { paddingRight: "2rem" }
                    }
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="btn-toggle-eye"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && (
                  <span className="error-message">{errors.password}</span>
                )}
              </div>

              <div>
                <label className="form-label">Confirm Password *</label>
                <div className="password-input-wrapper">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={data.confirmPassword}
                    onChange={(e) =>
                      setData({ ...data, confirmPassword: e.target.value })
                    }
                    className="form-input"
                    style={
                      errors.confirmPassword
                        ? { borderColor: "#ef4444", paddingRight: "2rem" }
                        : { paddingRight: "2rem" }
                    }
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="btn-toggle-eye"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={16} />
                    ) : (
                      <Eye size={16} />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <span className="error-message">
                    {errors.confirmPassword}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        <button type="submit" className="btn-primary-action">
          Register
        </button>
      </form>
    </div>
  );
}
