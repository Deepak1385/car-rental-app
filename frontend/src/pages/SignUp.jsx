import "../styles/Auth.css";

function SignUp({ setPage }) {
  const signup = () => {
    const name = document.getElementById("signupName").value;
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;

    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    alert("Account created successfully");
    setPage("signin");
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>Sign Up</h2>

        <input
          type="text"
          id="signupName"
          placeholder="Full Name"
          required
        />

        <input
          type="email"
          id="signupEmail"
          placeholder="Email"
          required
        />

        <input
          type="password"
          id="signupPassword"
          placeholder="Password"
          required
        />

        <button onClick={signup}>Create Account</button>

        <p>
          Already have an account?{" "}
          <a href="#" onClick={() => setPage("signin")}>
            Sign In
          </a>
        </p>
      </div>
    </div>
  );
}

export default SignUp;
