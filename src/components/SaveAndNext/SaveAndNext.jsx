import React from "react";
import './SaveAndNext.css'

const SaveAndNext = ({ setNext }) => {
  return (
    <div className="form-actions">
      <button type="submit" className="save-btn">
        Save
      </button>
      <button
        type="button"
        className="next-btn"
        onClick={() => setNext((e) => e + 1)}
      >
        Next
      </button>
    </div>
  );
};

export default SaveAndNext;
