import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import FlightList from "./components/FlightList";
import HotelList from "./components/HotelList";
import PackageList from "./components/PackageList";
import PaymentPage from "./components/PaymentPage";

function App() {
  return (
    <Router>
      <nav style={{ padding: "10px", background: "#f2f2f2" }}>
        <Link to="/" style={{ marginRight: "15px" }}>Flights</Link>
        <Link to="/hotels" style={{ marginRight: "15px" }}>Hotels</Link>
        <Link to="/packages">Packages</Link>
      </nav>

      <Routes>
        <Route path="/" element={<FlightList />} />
        <Route path="/hotels" element={<HotelList />} />
        <Route path="/packages" element={<PackageList />} />
        <Route path="/payment" element={<PaymentPage />} />
      </Routes>
    </Router>
  );
}

export default App;
