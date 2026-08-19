import {BrowserRouter,Routes,Route,} from "react-router-dom";
// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
// Pages
import Home from "./pages/Home";
import Foods from "./pages/Foods";
import FoodDetail from "./pages/FoodDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <BrowserRouter>

      {/* Navbar */}
      <Navbar />

      {/* Routes */}
      <Routes>

        {/* ================= PUBLIC ROUTES ================= */}

        {/* Home */}
        <Route path="/"element={<Home />}
        />

        {/* Foods */}
        <Route path="/foods"element={<Foods />}
        />

        {/* Food Detail */}
        <Route path="/foods/:id"element={<FoodDetail />}
        />

        {/* About */}
        <Route path="/about"element={<About />}
        />

        {/* Contact */}
        <Route path="/contact"element={<Contact />}/>

        {/* Login */}
        <Route path="/login" element={<Login />} />

        {/* Register */}
        <Route path="/register"element={<Register />}/>

        {/* ================= PROTECTED ROUTES ================= */}

        {/* Cart */}
        <Route path="/cart"element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />

        {/* Checkout */}
        <Route path="/checkout"element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />

      </Routes>

      {/* Footer */}
      <Footer />

    </BrowserRouter>
  );
}

export default App;