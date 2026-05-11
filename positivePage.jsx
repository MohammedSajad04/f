/* import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function PositivePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const value = location.state?.value;

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Positive Page</h2>
      {value !== undefined ? (
        <p>You entered a positive number: <strong>{value}</strong></p>
      ) : (
        <p>No number received!</p>
      )}
      <button onClick={() => navigate("/")}>Go Back</button>
    </div>
  );
}
 */