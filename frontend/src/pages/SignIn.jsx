import "../styles/Auth.css";

function SignIn({ setPage, setUserEmail }) {
  const signin = () => {
    const email = document.getElementById("signinEmail").value;
    const password = document.getElementById("signinPassword").value;

    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    setUserEmail(email);
    setPage("home");
  };

  return (
    <div className="auth-page">
      <header className="main-header">
        <h1 className="brand-title"></h1>
      </header>

      <div className="auth-container">
        <h2>Sign In</h2>

        <input
          type="email"
          id="signinEmail"
          placeholder="Email"
          required
        />

        <input
          type="password"
          id="signinPassword"
          placeholder="Password"
          required
        />

        <button onClick={signin}>Login</button>

        <p>
          Don't have an account?{" "}
          <a href="#" onClick={() => setPage("signup")}>
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
}

export default SignIn;
