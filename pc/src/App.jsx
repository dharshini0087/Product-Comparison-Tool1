import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ComparisonPage from "./pages/ComparisonPage";
import ComparisonVisualPage from "./pages/ComparisonVisualPage";
import Signup from "./components/Signup";
import Login from "./components/Login";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [products, setProducts] = useState([]);

  const handleLogin = (email, password) => {
    if (email && password) {
      setIsLoggedIn(true);
    }
  };

  return (
    <BrowserRouter>
      {isLoggedIn && <Navbar />}
      <Routes>
        <Route path="/" element={isLoggedIn ? <HomePage /> : <Login onLogin={handleLogin} />} />
        <Route path="/home" element={isLoggedIn ? <HomePage /> : <Login onLogin={handleLogin} />} />
        <Route path="/about" element={isLoggedIn ? <AboutPage /> : <Login onLogin={handleLogin} />} />
        <Route path="/compare" element={isLoggedIn ? <ComparisonPage products={products} setProducts={setProducts} /> : <Login onLogin={handleLogin} />} />
        <Route path="/compareVisual" element={isLoggedIn ? <ComparisonVisualPage products={products} /> : <Login onLogin={handleLogin} />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} /> {/* ✅ Added login route */}
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
