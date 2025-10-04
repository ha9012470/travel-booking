import { useNavigate } from "react-router-dom";

const hotels = [
  { id: 1, name: "Taj Palace", location: "Delhi", price: 5500 },
  { id: 2, name: "Leela Palace", location: "Goa", price: 7200 },
];

function HotelList() {
  const navigate = useNavigate();

  const handleBook = (hotel) => {
    navigate("/payment", { state: { item: hotel, type: "Hotel" } });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Available Hotels</h2>
      {hotels.map((h) => (
        <div key={h.id} style={{ marginBottom: "15px", border: "1px solid #ccc", padding: "10px" }}>
          <p>
            <strong>{h.name}</strong> ({h.location})
          </p>
          <p>Price: ₹{h.price}</p>
          <button onClick={() => handleBook(h)}>Book Now</button>
        </div>
      ))}
    </div>
  );
}

export default HotelList;
