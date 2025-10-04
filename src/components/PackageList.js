import { useNavigate } from "react-router-dom";

const packages = [
  { id: 1, name: "Goa 3N/4D", details: "Flight + Hotel + Breakfast", price: 12000 },
  { id: 2, name: "Kashmir 5N/6D", details: "Flight + Hotel + Sightseeing", price: 18000 },
];

function PackageList() {
  const navigate = useNavigate();

  const handleBook = (pack) => {
    navigate("/payment", { state: { item: pack, type: "Package" } });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Available Packages</h2>
      {packages.map((p) => (
        <div key={p.id} style={{ marginBottom: "15px", border: "1px solid #ccc", padding: "10px" }}>
          <p>
            <strong>{p.name}</strong> - {p.details}
          </p>
          <p>Price: ₹{p.price}</p>
          <button onClick={() => handleBook(p)}>Book Now</button>
        </div>
      ))}
    </div>
  );
}

export default PackageList;
