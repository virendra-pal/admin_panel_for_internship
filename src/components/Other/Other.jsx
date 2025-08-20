import React, { useState } from "react";
import { FaPlus, FaTimes } from "react-icons/fa";
import "./Other.css";

const Other = () => {
  const [plantPart, setPlantPart] = useState("");
  const [description, setDescription] = useState("");
  const [items, setItems] = useState([]);
  const [combinedWith, setCombinedWith] = useState("");
  const [location, setLocation] = useState("");

  const handleAdd = () => {
    if (plantPart && description) {
      setItems([...items, { type: plantPart, desc: description }]);
      setPlantPart("");
      setDescription("");
    }
  };

  const handleClear = () => {
    setPlantPart("");
    setDescription("");
  };

  return (
    <div className="form-container">
      <h3>Plant Parts And Its Purpose</h3>

      <div className="form-section">
        <div className="form-row form-row-f">
          <label>
            Plant Part <span className="required">*</span>
          </label>
          <select
            value={plantPart}
            onChange={(e) => setPlantPart(e.target.value)}
          >
            <option value="">Select</option>
            <option value="Leave">Leave</option>
            <option value="Bark">Bark</option>
            <option value="Root">Root</option>
            <option value="Stem">Stem</option>
          </select>
        </div>

        <div className="form-row">
          <label>
            Description <span className="required">*</span>
          </label>
          <input
            type="text"
            placeholder="Type here..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
      </div>

      <div className="button-row">
        <button className="add-butt" onClick={handleAdd}>
          <FaPlus /> Add
        </button>
        <button className="clear-btn" onClick={handleClear}>
          <FaTimes />
        </button>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>Type</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, idx) => (
            <tr key={idx}>
              <td>{item.type}</td>
              <td>{item.desc}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="form-row">
        <label>
          Best Combined With <span className="required">*</span>
        </label>
        <input
          type="text"
          placeholder="Type here..."
          value={combinedWith}
          onChange={(e) => setCombinedWith(e.target.value)}
        />
      </div>

      <div className="form-row">
        <label>
          Geographical Locations <span className="required">*</span>
        </label>
        <input
          type="text"
          placeholder="Type here..."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </div>
    </div>
  );
};

export default Other;
