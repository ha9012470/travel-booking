import { useNavigate } from "react-router-dom";

const flights = [
  { id: 1, name: "IndiGo 6E-203", from: "Delhi", to: "Mumbai", price: 3500 },
  { id: 2, name: "Air India AI-101", from: "Delhi", to: "Goa", price: 4200 },
];

function FlightList() {
  const navigate = useNavigate();

  const handleBook = (flight) => {
    navigate("/payment", { state: { item: flight, type: "Flight" } });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Available Flights</h2>
      {flights.map((f) => (
        <div key={f.id} style={{ marginBottom: "15px", border: "1px solid #ccc", padding: "10px" }}>
          <p>
            <strong>{f.name}</strong> ({f.from} → {f.to})
          </p>
          <p>Price: ₹{f.price}</p>
          <button onClick={() => handleBook(f)}>Book Now</button>
        </div>
      ))}
    </div>
  );
}

export default FlightList;
