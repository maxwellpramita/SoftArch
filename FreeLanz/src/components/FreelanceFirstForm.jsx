import { useState } from 'react';
import { ArrowLeft, ArrowRight, Upload, Cloud, Eye, EyeOff, CheckCircle2, AlertCircle } from 'lucide-react';
import './FreelanceFirstForm.css'; 

export default function FreelancerForm({ data, setData, onBack, onSubmitSuccess }) {
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [setSubmitError] = useState('');
  const [setIsLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [dragActiveId, setDragActiveId] = useState(false);
  const [dragActiveProp, setDragActiveProp] = useState(false);

  const handleFileUpload = (field, file) => {
    if (file) {
      setData(prev => ({
        ...prev,
        [field]: file,
        [`${field}Name`]: file.name
      }));
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const validateStep1 = () => {
    const tempErrors = {};
    if (!data.fullName.trim()) tempErrors.fullName = 'Nama lengkap wajib diisi!';
    if (!data.emailOrPhone.trim()) {
      tempErrors.emailOrPhone = 'Email atau nomor handphone wajib diisi!';
    } else {
      const isEmail = /\S+@\S+\.\S+/.test(data.emailOrPhone);
      const isPhone = /^[0-9\s+-.]{8,15}$/.test(data.emailOrPhone);
      if (!isEmail && !isPhone) {
        tempErrors.emailOrPhone = 'Format email atau nomor handphone tidak valid!';
      }
    }
    if (!data.identityCard) tempErrors.identityCard = 'Kartu Identitas wajib diunggah!';
    if (!data.projectProposal) tempErrors.projectProposal = 'Proposal Proyek wajib diunggah!';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const validateStep2 = () => {
    const tempErrors = {};
    if (!data.email.trim()) {
      tempErrors.email = 'Email wajib diisi!';
    } else if (!/\S+@\S+\.\S+/.test(data.email)) {
      tempErrors.email = 'Format email tidak valid!';
    }
    if (!data.phone.trim()) {
      tempErrors.phone = 'Nomor handphone wajib diisi!';
    } else if (!/^[0-9\s+-.]{8,15}$/.test(data.phone)) {
      tempErrors.phone = 'Format nomor handphone tidak valid!';
    }
    if (!data.bankAccount.trim()) tempErrors.bankAccount = 'Nomor rekening wajib diisi!';
    if (!data.bankName.trim()) tempErrors.bankName = 'Nama bank wajib diisi!';
    if (!data.password) {
      tempErrors.password = 'Kata sandi wajib diisi!';
    } else if (data.password.length < 6) {
      tempErrors.password = 'Kata sandi minimal berisi 6 karakter!';
    }
    if (data.password !== data.confirmPassword) {
      tempErrors.confirmPassword = 'Konfirmasi kata sandi tidak cocok!';
    }
    if (!data.location.trim()) tempErrors.location = 'Lokasi domisili wajib diisi!';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep1()) {
      setErrors({});
      const input = data.emailOrPhone.trim();
      const isEmail = /\S+@\S+\.\S+/.test(input);
      setData(prev => ({
        ...prev,
        email: isEmail ? input : prev.email,
        phone: !isEmail ? input : prev.phone
      }));
      setStep(2);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (validateStep2()) {
      setIsLoading(true);

      try {
        const formData = new FormData();

        const nameParts = data.fullName.trim().split(' ');
        const firstName = nameParts[0] || '';
        const lastName = nameParts.slice(1).join(' ') || '';

        formData.append('firstName', firstName);
        formData.append('lastName', lastName);
        formData.append('phone', data.phone);
        formData.append('email', data.email);
        formData.append('password', data.password);
        formData.append('role', 'FREELANCER');

        formData.append('bankAccount', data.bankAccount);
        formData.append('bankName', data.bankName);
        formData.append('location', data.location);

        formData.append('identityCard', data.identityCard); 
        formData.append('projectProposal', data.projectProposal);

        const response = await fetch('http://localhost:5000/api/auth/register-freelancer', {
          method: 'POST',
          body: formData, 
        });

        const result = await response.json();

        if (response.ok) {
          onSubmitSuccess();
        } else {
          setSubmitError(result.error || 'Gagal melakukan pendaftaran Freelancer.');
        }
      } catch (err) {
        console.error('Koneksi Error:', err);
        setSubmitError('Tidak dapat terhubung ke backend Express. Pastikan server aktif di port 5000!');
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="split-layout">
      <div className="brand-sidebar">
        <div className="brand-text-container">
          <span className="brand-title-small">Hi,</span>
          <h2 className="brand-heading">WELCOME<br />LANZER!</h2>
          <p className="brand-subheading">Sign up now and start finding your best gigs with FreeLanZ!</p>
        </div>

        <div className="brand-illustration-wrapper">
          <div className="brand-illustration">
            <svg className="w-full h-full" viewBox="0 0 100 60" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="30" cy="18" r="9" />
              <path d="M12 42c0-7 6-12 18-12s18 5 18 12" />
              <circle cx="68" cy="40" r="9" />
              <path d="M50 64c0-7 6-12 18-12s18 5 18 12" />
              <path d="M44 38h14m-12 4h10" strokeWidth="1.5" />
              <path d="M80 60h14m-12 4h10" strokeWidth="1.5" />
            </svg>
          </div>
        </div>
        <p className="brand-footer">© 2026 FreeLanZ Platform</p>
      </div>

      <div className="form-content-area">
        {step === 1 ? (
          <div>
            <div className="header-navigation">
              <button onClick={onBack} className="btn-nav-back">
                <ArrowLeft size={16} /> Back
              </button>
              <div className="step-indicator-wrapper">
                <div className="step-indicator-active">1</div>
                <div className="step-divider"></div>
                <div className="step-indicator-inactive">2</div>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="form-heading-title">CREATE_PROFILE</h3>
              <p className="form-heading-subtitle">SHOWCASE YOUR SKILLS</p>
            </div>

            <div className="form-field-group">
              <div>
                <label className="form-label">Full Name *</label>
                <input 
                  type="text"
                  placeholder="Lorem Ipsum"
                  value={data.fullName}
                  onChange={(e) => setData({ ...data, fullName: e.target.value })}
                  className="form-input"
                  style={errors.fullName ? {borderColor: '#ef4444'} : {}}
                />
                {errors.fullName && <p className="error-message"><AlertCircle size={14} /> {errors.fullName}</p>}
              </div>

              <div>
                <label className="form-label">Email / Phone Number *</label>
                <input 
                  type="text"
                  placeholder="0822 1234 5678"
                  value={data.emailOrPhone}
                  onChange={(e) => setData({ ...data, emailOrPhone: e.target.value })}
                  className="form-input"
                  style={errors.emailOrPhone ? {borderColor: '#ef4444'} : {}}
                />
                {errors.emailOrPhone && <p className="error-message"><AlertCircle size={14} /> {errors.emailOrPhone}</p>}
              </div>

              <div>
                <label className="form-label">Identity Card *</label>
                <div 
                  onDragOver={(e) => { e.preventDefault(); setDragActiveId(true); }}
                  onDragLeave={() => setDragActiveId(false)}
                  onDrop={(e) => { e.preventDefault(); setDragActiveId(false); if (e.dataTransfer.files?.[0]) handleFileUpload('identityCard', e.dataTransfer.files[0]); }}
                  className={`drag-drop-zone ${dragActiveId ? 'drag-drop-active' : ''} ${errors.identityCard ? 'drag-drop-error' : ''}`}
                >
                  <input type="file" className="absolute" style={{inset: 0, opacity: 0, cursor: 'pointer'}} onChange={(e) => handleFileUpload('identityCard', e.target.files[0])} accept="image/*,.pdf" />
                  <Upload className="upload-icon" />
                  {data.identityCardName ? (
                    <span className="upload-success-text"><CheckCircle2 size={14} /> {data.identityCardName}</span>
                  ) : (
                    <p className="upload-text">Drag your image here or click to <span className="upload-text-link">upload</span></p>
                  )}
                </div>
                {errors.identityCard && <p className="error-message"><AlertCircle size={14} /> {errors.identityCard}</p>}
              </div>

              <div>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px'}}>
                  <label className="form-label" style={{marginBottom: 0}}>Project Proposal *</label>
                  <span className="upload-text-link" style={{fontSize: '10px', textTransform: 'uppercase', cursor: 'pointer'}}>Download Template</span>
                </div>
                <div 
                  onDragOver={(e) => { e.preventDefault(); setDragActiveProp(true); }}
                  onDragLeave={() => setDragActiveProp(false)}
                  onDrop={(e) => { e.preventDefault(); setDragActiveProp(false); if (e.dataTransfer.files?.[0]) handleFileUpload('projectProposal', e.dataTransfer.files[0]); }}
                  className={`drag-drop-zone ${dragActiveProp ? 'drag-drop-active' : ''} ${errors.projectProposal ? 'drag-drop-error' : ''}`}
                >
                  <input type="file" className="absolute" style={{inset: 0, opacity: 0, cursor: 'pointer'}} onChange={(e) => handleFileUpload('projectProposal', e.target.files[0])} accept=".pdf,.doc,.docx" />
                  <Cloud className="upload-icon" />
                  {data.projectProposalName ? (
                    <span className="upload-success-text"><CheckCircle2 size={14} /> {data.projectProposalName}</span>
                  ) : (
                    <p className="upload-text">Drag your file here or click to <span className="upload-text-link">upload</span></p>
                  )}
                </div>
                {errors.projectProposal && <p className="error-message"><AlertCircle size={14} /> {errors.projectProposal}</p>}
              </div>
            </div>

            <button onClick={handleNext} className="btn-primary-action">
              Next <ArrowRight size={16} />
            </button>
          </div>
        ) : (

          <form onSubmit={handleSubmit}>
            <div className="header-navigation">
              <button type="button" onClick={() => setStep(1)} className="btn-nav-back">
                <ArrowLeft size={16} /> Previous
              </button>
              <div className="step-indicator-wrapper">
                <div className="step-indicator-completed">✓</div>
                <div className="step-divider"></div>
                <div className="step-indicator-active">2</div>
              </div>
            </div>

            <div className="mb-4">
              <h3 className="form-heading-title">PROFILE DETAILS</h3>
              <p className="form-heading-subtitle">COMPLETE YOUR ACCOUNT INFORMATION</p>
            </div>

            <div className="form-field-group" style={{marginTop: '1rem'}}>
              <div>
                <label className="form-label">Full Name *</label>
                <input type="text" disabled value={data.fullName} className="form-input-disabled" />
              </div>

              <div className="form-grid-2col">
                <div>
                  <label className="form-label">Email *</label>
                  <input 
                    type="email"
                    placeholder="jacqueline@binus.ac.id"
                    value={data.email}
                    onChange={(e) => setData({ ...data, email: e.target.value })}
                    className="form-input"
                    style={errors.email ? {borderColor: '#ef4444'} : {}}
                  />
                  {errors.email && <span className="error-message">{errors.email}</span>}
                </div>

                <div>
                  <label className="form-label">Phone Number *</label>
                  <input 
                    type="text"
                    placeholder="0822 1234 5678"
                    value={data.phone}
                    onChange={(e) => setData({ ...data, phone: e.target.value })}
                    className="form-input"
                    style={errors.phone ? {borderColor: '#ef4444'} : {}}
                  />
                  {errors.phone && <span className="error-message">{errors.phone}</span>}
                </div>
              </div>

              <div className="form-grid-2col">
                <div>
                  <label className="form-label">Bank Account Number *</label>
                  <input 
                    type="text"
                    placeholder="13301801342"
                    value={data.bankAccount}
                    onChange={(e) => setData({ ...data, bankAccount: e.target.value })}
                    className="form-input"
                    style={errors.bankAccount ? {borderColor: '#ef4444'} : {}}
                  />
                  {errors.bankAccount && <span className="error-message">{errors.bankAccount}</span>}
                </div>

                <div>
                  <label className="form-label">Bank *</label>
                  <input 
                    type="text"
                    placeholder="Central Bank Asia"
                    value={data.bankName}
                    onChange={(e) => setData({ ...data, bankName: e.target.value })}
                    className="form-input"
                    style={errors.bankName ? {borderColor: '#ef4444'} : {}}
                  />
                  {errors.bankName && <span className="error-message">{errors.bankName}</span>}
                </div>
              </div>

              <div className="form-grid-2col">
                <div>
                  <label className="form-label">Password *</label>
                  <div className="password-input-wrapper">
                    <input 
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={data.password}
                      onChange={(e) => setData({ ...data, password: e.target.value })}
                      className="form-input"
                      style={errors.password ? {borderColor: '#ef4444', paddingRight: '2rem'} : {paddingRight: '2rem'}}
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="btn-toggle-eye">
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {errors.password && <span className="error-message">{errors.password}</span>}
                </div>

                <div>
                  <label className="form-label">Confirm Password *</label>
                  <div className="password-input-wrapper">
                    <input 
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={data.confirmPassword}
                      onChange={(e) => setData({ ...data, confirmPassword: e.target.value })}
                      className="form-input"
                      style={errors.confirmPassword ? {borderColor: '#ef4444', paddingRight: '2rem'} : {paddingRight: '2rem'}}
                    />
                    <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="btn-toggle-eye">
                      {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
                </div>
              </div>

              <div>
                <label className="form-label">Location *</label>
                <input 
                  type="text"
                  placeholder="Jakarta, Indonesia"
                  value={data.location}
                  onChange={(e) => setData({ ...data, location: e.target.value })}
                  className="form-input"
                  style={errors.location ? {borderColor: '#ef4444'} : {}}
                />
                {errors.location && <span className="error-message">{errors.location}</span>}
              </div>
            </div>

            <button type="submit" className="btn-primary-action">
              Register
            </button>
          </form>
        )}
      </div>
    </div>
  );
}