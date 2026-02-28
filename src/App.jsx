import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [book, setBook] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://psychic-carnival-jjq6x467qw952jp66-5001.app.github.dev/books"); // เปลี่ยนเป็น API จริง

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result = await response.json(); // Parse JSON
        setBook(result.books); // save ลง state
      } catch (err) {
        console.log(err.message);
      } finally {
        // setLoading(false);
      }
    };

    fetchData();
  }, []);

  const bookList = book.map((b) => (
    <div className="book-card" key={b.id}>
      <img src={b.image_url} alt={b.title} className="book-image" />
      <div className="book-info">
        <h2 className="book-title">{b.title}</h2>
        <p className="book-author">{b.author}</p>
        <p className="book-price">{b.price}</p>
      </div>
    </div>
  ));

  console.log(book);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">Welcome to Anime Ebook</h1>
          <nav className="category-nav">
            <a href="#" className="nav-link">Fiction</a>
            <a href="#" className="nav-link">Fantasy</a>
            <a href="#" className="nav-link">Romance</a>
            <a href="#" className="nav-link">Sci‑Fi</a>
          </nav>
          <div className="search-container">
            <input
              type="text"
              placeholder="Search books..."
              className="search-box"
            />
          </div>
        </div>
      </header>

      <main>
        <div className="book-grid">{bookList}</div>
      </main>

      <footer className="app-footer">
        <p>© {new Date().getFullYear()} Anime Ebook. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;