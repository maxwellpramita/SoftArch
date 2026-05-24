import './RoleComponent.css'; 

export default function RoleSelection({ onSelectFreelancer, onSelectClient, onSelectLogin}) {
  return (
    <div className="role-container">
      <span className="role-greeting">Hellooo,</span>
      <h1 className="role-welcome">WELCOME</h1>
      <h2 className="role-brand">ABOARD!</h2>
      <p className="role-desc">Choose the role that fits you best!</p>

      <div className="role-grid">
      
        <button onClick={onSelectFreelancer} className="btn-role-freelancer">
          <div className="icon-svg-wrapper">
            <div className="role-svg">
              <svg className="w-full h-full" viewBox="0 0 100 60" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="35" cy="18" r="8" />
                <path d="M20 40c0-6 5-10 15-10s15 4 15 10" />
                <path d="M48 35h14m-12 5h10" strokeWidth="1.5" />
                <circle cx="65" cy="38" r="8" />
                <path d="M50 60c0-6 5-10 15-10s15 4 15 10" />
                <path d="M78 55h14m-12 5h10" strokeWidth="1.5" />
              </svg>
            </div>
          </div>
          <div className="role-badge">I am a Freelancer</div>
        </button>

        <button onClick={onSelectClient} className="btn-role-client">
          <div className="icon-svg-wrapper">
            <div className="role-svg">
              <svg className="w-full h-full" viewBox="0 0 100 60" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M15 10h20a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5h-12l-8 6v-6a5 5 0 0 1-5-5V15a5 5 0 0 1 5-5z" />
                <line x1="20" y1="16" x2="30" y2="16" strokeWidth="2" />
                <line x1="20" y1="21" x2="27" y2="21" strokeWidth="2" />
                <circle cx="65" cy="18" r="7" />
                <path d="M55 35c0-5 4-8 10-8s10 3 10 8" />
                <circle cx="25" cy="44" r="7" />
                <path d="M15 60c0-5 4-8 10-8s10 3 10 8" />
                <path d="M55 38h20a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5h-5l-8 6v-6a5 5 0 0 1-7-5v-10a5 5 0 0 1 5-5z" />
                <line x1="60" y1="44" x2="70" y2="44" strokeWidth="2" />
              </svg>
            </div>
          </div>
          <div className="role-badge">I am a Client</div>
        </button>
      </div>

      <p className="role-footer">
        Already have an account?{' '}
        <a href="#login" className="role-login-link" onClick={onSelectLogin} >Log_In</a>
      </p>
    </div>
  );
}