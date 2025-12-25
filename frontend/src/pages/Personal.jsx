import "../styles/Personal.css";

function Personal({ setPage }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    setPage("book"); // ✅ GO TO BOOK PAGE
  };

  return (
    <div className="page-wrapper">
      {/* NAVBAR */}
      <header className="navbar-header">
        <div className="navbar-container">
          <div className="site-branding">
            <h1>ALPHA</h1>
          </div>
        </div>
      </header>

      {/* CONTENT */}
      <main className="container">
        <h2>Your Details</h2>

        <form className="book-form" onSubmit={handleSubmit}>
          <p>
            Customer Name:
            <input type="text" placeholder="Enter your name" required />
          </p>

          <p>
            Email:
            <input type="email" placeholder="Enter your email" required />
          </p>

          <p>
            Mobile Number:
            <input type="tel" placeholder="Enter mobile number" required />
          </p>

          <button type="submit" className="btn">
            Book Now
          </button>
        </form>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <p>Contact: rento2025@mail.com</p>
        <p>© 2025 Rento. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Personal;
