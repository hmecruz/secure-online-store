import React from "react";
import "./PwnedPopup.css";
import { useNavigate } from "react-router-dom";

export default function PwnedPopup({ isOpen, onClose ,count }) {
  const navigate = useNavigate();

  const handleChangePassword = () => {
    navigate("ChangePassPage");
    onClose();
  };
  if (isOpen) {
    document.body.classList.add("active-popup");
  } else {
    document.body.classList.remove("active-popup");
  }

  return (
    <>
      {isOpen && (
        <div className="popup">
          <div className="overlay"></div>
          <div className="popup-content">
            <h2>Esta password foi descoberta {count} vezes</h2>
            <p>
              Esta senha já apareceu em violações de dados e não deve ser usada.
              É recomendado alterá-la
            </p>
            <button className="close-popup" onClick={onClose}>
              Close
            </button>
            <button className="change-popup" onClick={handleChangePassword}>
              Change password
            </button>
          </div>
        </div>
      )}
    </>
  );
}
