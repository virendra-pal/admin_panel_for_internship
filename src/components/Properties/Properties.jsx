import React, { useState } from "react";
import {
  FaImage,
  FaApple,
  FaBeer,
  FaCamera,
  FaCloud,
  FaHeart,
} from "react-icons/fa";
import "./Properties.css";

const Properties = () => {
  // Available icons
  const iconOptions = [FaApple, FaBeer, FaCamera, FaCloud, FaHeart];

  // Formulations: each has text + icon
  const [formulations, setFormulations] = useState([
    { text: "", icon: FaImage },
  ]);

  // Track which row modal is open
  const [showModal, setShowModal] = useState(null);

  // Uses
  const [uses, setUses] = useState([
    "Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem Ipsum Has Been.",
    "Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem Ipsum Has Been.",
    "",
  ]);

  const handleFormulationChange = (index, value) => {
    const updated = [...formulations];
    updated[index].text = value;
    setFormulations(updated);
  };

  const handleUseChange = (index, value) => {
    const updated = [...uses];
    updated[index] = value;
    setUses(updated);
  };

  const addFormulation = () =>
    setFormulations([...formulations, { text: "", icon: FaImage }]);

  const addUse = () => setUses([...uses, ""]);

  const removeFormulation = (index) =>
    setFormulations(formulations.filter((_, i) => i !== index));

  const removeUse = (index) => {
    setUses(uses.filter((_, i) => i !== index));
  };

  return (
    <div className="properties-container">
      {/* Ayurvedic Properties Section */}
      <div className="section ayurvedic-properties">
        <h3>Ayurvedic Properties</h3>
        <div className="ayurvedic-properties-container">
          {["Rasa", "Veerya", "Guna", "Vipaka"].map((label, i) => (
            <div key={i} className="property-field">
              <label>
                {label} <span className="required">*</span>
              </label>
              <input type="text" placeholder="Type here..." />
            </div>
          ))}
        </div>
      </div>

      {/* Important Formulations Section */}
      <div className="section">
        <h3>Important Formulations</h3>
        <div className="important-formulations">
          {formulations.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div key={index} className="formulation-row">
                <div className="upload-icon-picker">
                  <button
                    type="button"
                    className="upload-button"
                    onClick={() => setShowModal(index)}
                  >
                    <IconComponent className="upload-icon" />
                    {item.icon === FaImage && <span>Upload icon</span>}
                  </button>

                  {showModal === index && (
                    <div className="icon-modal">
                      <div className="icon-grid">
                        {iconOptions.map((Icon, idx) => (
                          <button
                            key={idx}
                            type="button"
                            className="icon-option"
                            onClick={() => {
                              const updated = [...formulations];
                              updated[index].icon = Icon;
                              setFormulations(updated);
                              setShowModal(null);
                            }}
                          >
                            <Icon />
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        className="close-button"
                        onClick={() => setShowModal(null)}
                      >
                        Close
                      </button>
                    </div>
                  )}
                </div>

                <input
                  type="text"
                  value={item.text}
                  onChange={(e) =>
                    handleFormulationChange(index, e.target.value)
                  }
                  placeholder="Enter formulation"
                />
                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => removeFormulation(index)}
                >
                  ✖
                </button>
              </div>
            );
          })}
        </div>
        <button type="button" className="add-btn" onClick={addFormulation}>
          Add Another Item
        </button>
      </div>

      {/* Therapeutic Uses Section */}
      <div className="section therapeutic-uses">
        <h3>Therapeutic Uses</h3>
        {uses.map((item, index) => (
          <div key={index} className="use-row">
            <input
              type="text"
              value={item}
              onChange={(e) => handleUseChange(index, e.target.value)}
              placeholder={
                "Enter Here"
              }
            />
            <button
              type="button"
              className="delete-btn"
              onClick={() => removeUse(index)}
            >
              ✖
            </button>
          </div>
        ))}
        <button type="button" className="add-btn" onClick={addUse}>
          Add Another Item
        </button>
      </div>
    </div>
  );
};

export default Properties;
