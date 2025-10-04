import React from "react";

const Navbar = ({tab, setTab}) => {
  return (
    <nav className="nav">
      <h1 className="brand">Travel Booking</h1>
      <div className="tabs">
        <button className={tab==="hotels"?"active":""} onClick={()=>setTab("hotels")}>Hotels</button>
        <button className={tab==="flights"?"active":""} onClick={()=>setTab("flights")}>Flights</button>
        <button className={tab==="packages"?"active":""} onClick={()=>setTab("packages")}>Packages</button>
        <button className={tab==="payment"?"active":""} onClick={()=>setTab("payment")}>Payment</button>
      </div>
    </nav>
  );
};

export default Navbar;
