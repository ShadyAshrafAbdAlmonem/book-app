import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import './mastercard-payment-page.css';

export default function MasterCardPaymentComponent() {
  const location = useLocation();
  const navigate = useNavigate(); 
  const { book } = location.state; 

  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  const [isFormValid, setIsFormValid] = useState(false); 
  const [showDialog, setShowDialog] = useState(false); 

  const checkFormValidity = () => {
    if (cardNumber && expiryDate && cvv) {
      setIsFormValid(true);
    } else {
      setIsFormValid(false);
    }
  };

  const handleSubmit = () => {
    console.log(`Paying for ${book.name} using MasterCard: ${cardNumber}`);
    console.log("Expiry Date:", expiryDate);
    console.log("CVV:", cvv);
    setShowDialog(true); 
  };

  const handleDialogClose = () => {
    setShowDialog(false);
    navigate("/home"); 
  };

  return (
    <div className="payment-container">
      <div className="payment-card">
        <h1 className="payment-title">MasterCard Payment for: {book.name}</h1>
        <p className="payment-price">Price: ${book.price}</p>

        <div className="payment-form">
          <h3>Enter MasterCard Card Details</h3>

          <label>
            <span>Card Number:</span>
            <input
              type="text"
              value={cardNumber}
              onChange={(e) => {
                setCardNumber(e.target.value);
                checkFormValidity();
              }}
              placeholder="Enter card number"
              className="input-field"
            />
          </label>

          <label>
            <span>Expiry Date:</span>
            <input
              type="text"
              value={expiryDate}
              onChange={(e) => {
                setExpiryDate(e.target.value);
                checkFormValidity();
              }}
              placeholder="MM/YY"
              className="input-field"
            />
          </label>

          <label>
            <span>CVV:</span>
            <input
              type="text"
              value={cvv}
              onChange={(e) => {
                setCvv(e.target.value);
                checkFormValidity();
              }}
              placeholder="CVV"
              className="input-field"
            />
          </label>

          <button
            className="submit-btn"
            onClick={handleSubmit}
            disabled={!isFormValid} 
          >
            Submit Payment
          </button>
        </div>
      </div>

      {showDialog && (
        <div className="dialog">
          <div className="dialog-content">
            <h2>Thank you!</h2>
            <p>Your payment for {book.name} was successful.</p>
            <button className="close-btn" onClick={handleDialogClose}>
              Go to Home
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

