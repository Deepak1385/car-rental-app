import "../styles/Home.css";

const cars = [
  {
    name: "Ertica",
    price: "Rs.8000/day",
    img: "https://tse4.mm.bing.net/th/id/OIP.jxZRFqhRgNYtnxoOSBV-GwHaE8?pid=Api&P=0&h=180",
  },
  {
    name: "XUV",
    price: "Rs.10000/day",
    img: "https://tse2.mm.bing.net/th/id/OIP.5-lGBCblzU7QuqTphuDLWwHaEK?pid=Api&P=0&h=180",
  },
  {
    name: "Scorpio",
    price: "Rs.16000/day",
    img: "https://wallpapercave.com/wp/wp7685819.jpg",
  },
  {
    name: "Mahendra EV",
    price: "Rs.14000/day",
    img: "https://images.drive.com.au/driveau/image/upload/c_fill,f_auto,g_auto,h_1080,q_auto:eco,w_1920/v1/cms/uploads/dxyups3bisymzoutkgoe",
  },
  {
    name: "Harrier EV",
    price: "Rs.17000/day",
    img: "https://gaadiwaadi.com/wp-content/uploads/2023/01/tata-harrier-ev-4-1068x642.jpg",
  },
  {
    name: "Swift",
    price: "Rs.8000/day",
    img: "https://wallpaperaccess.com/full/94339.jpg",
  },
  {
    name: "Fortuner",
    price: "Rs.11000/day",
    img: "https://wallpapercave.com/wp/wp2087439.jpg",
  },
  {
    name: "Thar",
    price: "Rs.15000/day",
    img: "https://images.news18.com/ibnlive/uploads/2020/08/1597473433_mahindra-thar-4x4-new-suv.jpg",
  },
];

function Home({ setPage }) {
  return (
    <>
      {/* NAVBAR */}
      <header className="navbar-header">
        <div className="navbar-container">
          <div className="site-branding">
            <h1>ALPHA</h1>
          </div>

          <nav className="navbar">
            <ul className="nav-list">
              <li><a href="#cars">Our Cars</a></li>
              <li><a href="#about">About Us</a></li>
              <li>
                <button
                  className="nav-btn"
                  onClick={() => setPage("signin")}
                >
                  Sign In
                </button>
              </li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* MAIN */}
      <main className="container">
        <marquee>
          <p><em>We work for your comfort</em></p>
        </marquee>

        <section id="cars">
          <h2>Our Cars</h2>

          <div className="card-grid">
            {cars.map((car, index) => (
              <article className="card" key={index}>
                <img src={car.img} alt={car.name} />
                <h3>{car.name}</h3>
                <p className="price">{car.price}</p>

                {/* ✅ GO TO PERSONAL PAGE */}
                <button
                  className="apply-btn"
                  onClick={() => setPage("personal")}
                >
                  Book
                </button>
              </article>
            ))}
          </div>
        </section>

        <section id="about">
          <h2 className="about-title">About Us</h2>
          <p>
            <strong>ALPHA</strong> — We make car rentals simple, reliable and
            comfortable. Your journey matters.
          </p>
        </section>
      </main>

      <footer id="contact" className="site-footer">
        <p>Contact: rento2025@mail.com</p>
        <p>© 2025 Rento. All rights reserved.</p>
      </footer>
    </>
  );
}

export default Home;
