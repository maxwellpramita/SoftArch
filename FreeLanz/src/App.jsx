import { useState, useEffect } from "react";

// ── Auth & Register ──────────────────────────────
import RoleSelection from "./components/RoleComponent";
import FreelancerForm from "./components/FreelanceFirstForm";
import ClientForm from "./components/ClientForm";
import LoginForm from "./components/LoginForm";

// ── Main Pages ───────────────────────────────────
import ExplorePage from "./pages/Explore";
import ChatsApp from "./pages/Chat";
import FreeLanZDashboard from "./pages/Project";
import ProjectEvaluation from "./pages/Rating";

import "./App.css";

export default function App() {
  // 'role-selection' | 'freelancer' | 'client' | 'login' | 'success'
  // 'explore' | 'chat' | 'project' | 'rating'
  const [currentStep, setCurrentStep] = useState("role-selection");

  // ── Data Register ────────────────────────────────
  const [freelancerData, setFreelancerData] = useState({
    fullName: "",
    emailOrPhone: "",
    identityCard: null,
    identityCardName: "",
    projectProposal: null,
    projectProposalName: "",
    email: "",
    phone: "",
    bankAccount: "",
    bankName: "",
    password: "",
    confirmPassword: "",
    location: "",
  });

  const [clientData, setClientData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // ── State Rating (dari ZIP) ──────────────────────
  const [isRated, setIsRated] = useState(
    () => !!localStorage.getItem("isProjectRated"),
  );

  useEffect(() => {
    const handleStorageChange = () => {
      setIsRated(!!localStorage.getItem("isProjectRated"));
    };
    handleStorageChange();
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [currentStep]);

  // ── Reset ke awal ────────────────────────────────
  const handleReset = () => {
    setFreelancerData({
      fullName: "",
      emailOrPhone: "",
      identityCard: null,
      identityCardName: "",
      projectProposal: null,
      projectProposalName: "",
      email: "",
      phone: "",
      bankAccount: "",
      bankName: "",
      password: "",
      confirmPassword: "",
      location: "",
    });
    setClientData({
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
    setCurrentStep("role-selection");
  };

  // ── Render ───────────────────────────────────────
  const renderContent = () => {
    switch (currentStep) {
      // === AUTH FLOW ===
      case "role-selection":
        return (
          <div className="app-container blueprint-grid">
            <div className="bg-triangle-1" />
            <div className="bg-triangle-2" />
            <div className="card-wrapper">
              <RoleSelection
                onSelectFreelancer={() => setCurrentStep("freelancer")}
                onSelectClient={() => setCurrentStep("client")}
                onSelectLogin={() => setCurrentStep("login")}
              />
            </div>
          </div>
        );

      case "freelancer":
        return (
          <div className="app-container blueprint-grid">
            <div className="bg-triangle-1" />
            <div className="bg-triangle-2" />
            <div className="card-wrapper">
              <FreelancerForm
                data={freelancerData}
                setData={setFreelancerData}
                onBack={() => setCurrentStep("role-selection")}
                onSubmitSuccess={() => setCurrentStep("success")}
              />
            </div>
          </div>
        );

      case "client":
        return (
          <div className="app-container blueprint-grid">
            <div className="bg-triangle-1" />
            <div className="bg-triangle-2" />
            <div className="card-wrapper">
              <ClientForm
                data={clientData}
                setData={setClientData}
                onBack={() => setCurrentStep("role-selection")}
                onSubmitSuccess={() => setCurrentStep("login")}
              />
            </div>
          </div>
        );

      case "login":
        return (
          <div className="app-container blueprint-grid">
            <div className="bg-triangle-1" />
            <div className="bg-triangle-2" />
            <div className="card-wrapper">
              <LoginForm
                onBack={() => setCurrentStep("role-selection")}
                onSuccess={() => setCurrentStep("explore")} // ✅ setelah login → chat
              />
            </div>
          </div>
        );

      case "success":
        return (
          <div className="app-container blueprint-grid">
            <div className="bg-triangle-1" />
            <div className="bg-triangle-2" />
            <div className="card-wrapper">
              <div className="success-container">
                <h2 className="success-title">REGISTRATION SUCCESS!</h2>
                <p className="success-desc">
                  Selamat! Akun FreeLanZ Anda berhasil dibuat. Silakan periksa
                  email untuk verifikasi lebih lanjut!
                </p>
                <button onClick={handleReset} className="btn-home">
                  Kembali ke Menu Utama
                </button>
              </div>
            </div>
          </div>
        );

      // === MAIN PAGES (dari ZIP) ===
      case "explore":
        return (
          <ExplorePage
            onChangePage={setCurrentStep}
            currentPage={currentStep}
          />
        );

      case "chat":
        return (
          <ChatsApp onChangePage={setCurrentStep} currentPage={currentStep} />
        );

      case "project":
        return (
          <FreeLanZDashboard
            onChangePage={setCurrentStep}
            currentPage={currentStep}
            isRated={isRated}
          />
        );

      case "rating":
        return <ProjectEvaluation onChangePage={setCurrentStep} />;

      default:
        return null;
    }
  };

  return <div>{renderContent()}</div>;
}
