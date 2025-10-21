import { Link, Route, Routes } from 'react-router-dom';
import './App.css';
import ProductsPage from './pages/ProductsPage.jsx';

function App() {
  return (
    <div className="container">
      <header className="header">
        <h1>MERN Shopping</h1>
        <nav>
          <Link to="/">Products</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<ProductsPage />} />
        </Routes>
      </main>
      <footer className="footer">Demo app for CRUD and validation</footer>
    </div>
  );
}

export default App;
