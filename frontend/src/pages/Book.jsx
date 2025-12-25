import "../styles/Book.css";

function Book({ setPage }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Booking placed successfully!");
    setPage("home"); // 🔁 Go back to Home after booking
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

      {/* BOOKING FORM */}
      <section className="container">
        <h2>Book Now</h2>

        <form className="book-form" onSubmit={handleSubmit}>
          <p>
            Select Car:
            <select required>
              <option disabled selected hidden>Choose your car</option>
              <option>Ertica</option>
              <option>XUV</option>
              <option>Scorpio</option>
              <option>Mahendra.EV</option>
              <option>Harrier.EV</option>
              <option>Swift</option>
              <option>Fortuner</option>
              <option>Thar</option>
            </select>
          </p>

          <p>
            Pick Up Date:
            <input type="date" required />
            Return Date:
            <input type="date" required />
          </p>

          <p>
            Payment Method:
            <label><input type="radio" name="payment" required /> Card</label>
            <label><input type="radio" name="payment" /> UPI</label>
            <label><input type="radio" name="payment" /> Cash</label>
          </p>

          <p>
            Pick Up Address:
            <textarea placeholder="Enter pick up address" required></textarea>
          </p>

          <p>
            Feedback / Instructions:
            <textarea placeholder="Feedback"></textarea>
          </p>

          <p className="btn-row">
            <button type="submit" className="btn primary">Place Booking</button>
            <button type="reset" className="btn secondary">Cancel</button>
          </p>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <p>Contact: rento2025@mail.com</p>
        <p>© 2025 Rento. All rights reserved.</p>
        <p>We don’t just rent cars—we deliver experiences.</p>
      </footer>
    </div>
  );
}

export default Book;
