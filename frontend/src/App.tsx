import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import FarmerProfile from "./pages/FarmerProfile";
import LenderDashboard from "./pages/LenderDashboard";
import Chatbot from "./pages/Chatbot";
import Insights from "./pages/Insights";
import Resources from "./pages/Resources";
import Calculator from "./pages/Calculator";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/farmer-profile" element={<FarmerProfile />} />
          <Route path="/lender-dashboard" element={<LenderDashboard />} />
          <Route path="/chatbot" element={<Chatbot />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
