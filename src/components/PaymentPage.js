import React, { useState } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";

const STORAGE_KEY = "travel_demo_bookings";

function maskCard(cardNumber) {
  const s = (cardNumber || "").replace(/\s+/g, "");
  if (s.length < 4) return "****";
  return "**** **** **** " + s.slice(-4);
}

function maskUPI(upi) {
  if (!upi) return "****";
  const parts = upi.split("@");
  if (parts.length === 2) {
    const name = parts[0];
    const maskedName = name.length <= 2 ? name[0] + "*" : name[0] + "*".repeat(Math.max(1, name.length - 2)) + name.slice(-1);
    return maskedName + "@" + parts[1];
  }
  return upi;
}

function saveBookingToLocalStorage(booking) {
  const current = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  current.push(booking);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
}

export default function PaymentPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { item, type } = location.state || {};

  const [username, setUsername] = useState("");
  const [paymentMode, setPaymentMode] = useState("");
  // Card fields
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  // UPI
  const [upiId, setUpiId] = useState("");
  // Netbanking
  const [bankName, setBankName] = useState("");
  const [accNumber, setAccNumber] = useState("");
  // State after pay
  const [paid, setPaid] = useState(false);
  const [txnId, setTxnId] = useState("");
  const [maskedInfo, setMaskedInfo] = useState("");

  if (!item) {
    return (
      <div style={{ padding: 20 }}>
        <h2>No booking selected</h2>
        <Link to="/">Go back to booking</Link>
      </div>
    );
  }

  const validateAndBuildPayment = () => {
    if (!username.trim()) {
      alert("Please enter your name.");
      return null;
    }
    if (!paymentMode) {
      alert("Please choose a payment mode.");
      return null;
    }

    if (paymentMode === "Credit Card" || paymentMode === "Debit Card") {
      const num = cardNumber.replace(/\s+/g, "");
      if (num.length < 12) {
        alert("Please enter a valid card number.");
        return null;
      }
      if (!cardName.trim()) {
        alert("Please enter name on card.");
        return null;
      }
      if (!expiry.trim()) {
        alert("Please enter expiry (MM/YY).");
        return null;
      }
      if (cvv.length < 3) {
        alert("Please enter CVV.");
        return null;
      }
      return {
        mode: paymentMode,
        raw: { cardNumber: num, cardName, expiry },
        masked: maskCard(num)
      };
    }

    if (paymentMode === "UPI") {
      if (!upiId.trim() || !upiId.includes("@")) {
        alert("Please enter a valid UPI ID (e.g. name@bank).");
        return null;
      }
      return {
        mode: "UPI",
        raw: { upiId },
        masked: maskUPI(upiId)
      };
    }

    if (paymentMode === "Net Banking") {
      if (!bankName.trim() || !accNumber.trim()) {
        alert("Please enter bank name and account number.");
        return null;
      }
      const maskedAcc = accNumber.length > 4 ? "****" + accNumber.slice(-4) : "****";
      return {
        mode: "Net Banking",
        raw: { bankName, accNumber },
        masked: `${bankName} • ${maskedAcc}`
      };
    }

    if (paymentMode === "Cash on Delivery") {
      return {
        mode: "Cash on Delivery",
        raw: {},
        masked: "Cash on Delivery"
      };
    }

    return null;
  };

  const handlePay = (e) => {
    e.preventDefault();

    const payment = validateAndBuildPayment();
    if (!payment) return;

    // generate txn id
    const tx = "TXN" + Date.now().toString().slice(-8) + Math.floor(Math.random() * 9000 + 1000);
    setTxnId(tx);
    setMaskedInfo(payment.masked);

    // Build booking object and save to localStorage
    const booking = {
      id: `${type}_${item.id}_${Date.now()}`,
      type,
      item,
      customerName: username,
      paymentMode: payment.mode,
      paymentMasked: payment.masked,
      txnId: tx,
      bookedAt: new Date().toISOString()
    };

    saveBookingToLocalStorage(booking);

    // mark paid and show success UI
    setPaid(true);
  };

  return (
    <div style={{ padding: 20, maxWidth: 720 }}>
      <h2>Payment Page</h2>

      {!paid ? (
        <>
          <div style={{ marginBottom: 12 }}>
            <strong>Booking:</strong> {type} — <span style={{ fontWeight: 600 }}>{item.name}</span>
            {item.from && item.to && <div>Route: {item.from} → {item.to}</div>}
            {item.location && <div>Location: {item.location}</div>}
            {item.details && <div>Details: {item.details}</div>}
            <div style={{ marginTop: 6 }}><strong>Price: ₹{item.price}</strong></div>
          </div>

          <form onSubmit={handlePay}>
            <div style={{ marginBottom: 10 }}>
              <label>
                Your Name:
                <br />
                <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter your name" />
              </label>
            </div>

            <div style={{ marginBottom: 10 }}>
              <label>
                Payment Mode:
                <br />
                <select value={paymentMode} onChange={(e) => setPaymentMode(e.target.value)}>
                  <option value="">-- Choose --</option>
                  <option value="UPI">UPI</option>
                  <option value="Credit Card">Credit Card</option>
                  <option value="Debit Card">Debit Card</option>
                  <option value="Net Banking">Net Banking</option>
                  <option value="Cash on Delivery">Cash on Delivery</option>
                </select>
              </label>
            </div>

            {/* Conditional fields */}
            {(paymentMode === "Credit Card" || paymentMode === "Debit Card") && (
              <div style={{ marginBottom: 10 }}>
                <label>
                  Card Number:
                  <br />
                  <input value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} placeholder="1234 5678 9012 3456" />
                </label>
                <br />
                <label>
                  Name on Card:
                  <br />
                  <input value={cardName} onChange={(e) => setCardName(e.target.value)} placeholder="Name on card" />
                </label>
                <br />
                <label>
                  Expiry (MM/YY):
                  <br />
                  <input value={expiry} onChange={(e) => setExpiry(e.target.value)} placeholder="MM/YY" />
                </label>
                <br />
                <label>
                  CVV:
                  <br />
                  <input value={cvv} onChange={(e) => setCvv(e.target.value)} placeholder="123" type="password" />
                </label>
              </div>
            )}

            {paymentMode === "UPI" && (
              <div style={{ marginBottom: 10 }}>
                <label>
                  UPI ID:
                  <br />
                  <input value={upiId} onChange={(e) => setUpiId(e.target.value)} placeholder="yourname@bank" />
                </label>
              </div>
            )}

            {paymentMode === "Net Banking" && (
              <div style={{ marginBottom: 10 }}>
                <label>
                  Bank Name:
                  <br />
                  <input value={bankName} onChange={(e) => setBankName(e.target.value)} placeholder="e.g. HDFC Bank" />
                </label>
                <br />
                <label>
                  Account Number:
                  <br />
                  <input value={accNumber} onChange={(e) => setAccNumber(e.target.value)} placeholder="Account number" />
                </label>
              </div>
            )}

            {paymentMode === "Cash on Delivery" && (
              <div style={{ marginBottom: 10 }}>
                <small>Cash on delivery selected. You will pay in person.</small>
              </div>
            )}

            <div>
              <button type="submit">Pay Now</button>
              <button type="button" style={{ marginLeft: 8 }} onClick={() => navigate(-1)}>Cancel</button>
            </div>
          </form>
        </>
      ) : (
        <div style={{ background: "#d4edda", color: "#155724", padding: 16, borderRadius: 6 }}>
          <h3>✅ Payment Successful!</h3>
          <p>Thank you <strong>{username}</strong>, your booking for <strong>{type}: {item.name}</strong> is confirmed.</p>
          <p>Payment Mode: <strong>{paymentMode}</strong></p>
          <p>Payment Detail: <strong>{maskedInfo}</strong></p>
          <p>Transaction ID: <strong>{txnId}</strong></p>

          <div style={{ marginTop: 12 }}>
            <Link to="/my-bookings">View My Bookings</Link>
            <span style={{ marginLeft: 12 }}>
              <button onClick={() => navigate("/")}>Back to Home</button>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
