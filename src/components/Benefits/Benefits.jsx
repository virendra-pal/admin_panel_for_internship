import React, { useState } from "react";
import EmojiPicker from "emoji-picker-react";
import { FaTimes } from "react-icons/fa";
import "./Benefits.css";

const Benefits = () => {
  const [benefitEmojis, setBenefitEmojis] = useState([""]);
  const [openPickerIndex, setOpenPickerIndex] = useState(null);

  const handleEmojiClick = (emojiData) => {
    setSelectedEmoji(emojiData.emoji);
    setShowPicker(false);
  };

  const [whyToUse, setWhyToUse] = useState([""]);
  const [benefits, setBenefits] = useState([""]);
  const [prakritiImpact, setPrakritiImpact] = useState({
    vata: "",
    kapha: "",
    pitta: "",
    vataReason: "",
    kaphaReason: "",
    pittaReason: "",
  });

  // Why To Use handlers
  const handleWhyChange = (index, value) => {
    const updated = [...whyToUse];
    updated[index] = value;
    setWhyToUse(updated);
  };
  const addWhy = () => setWhyToUse([...whyToUse, ""]);
  const removeWhy = (index) =>
    setWhyToUse(whyToUse.filter((_, i) => i !== index));

  // Benefits handlers
  const handleBenefitChange = (index, value) => {
    const updated = [...benefits];
    updated[index] = value;
    setBenefits(updated);
  };
  const addBenefit = () => setBenefits([...benefits, ""]);
  const removeBenefit = (index) =>
    setBenefits(benefits.filter((_, i) => i !== index));

  // Prakriti Impact handlers
  const handlePrakritiChange = (field, value) => {
    setPrakritiImpact({ ...prakritiImpact, [field]: value });
  };

  return (
    <div className="benefits-form">
      {/* Why To Use Section */}
      <h2>Why To Use?</h2>
      {whyToUse.map((text, index) => (
        <div key={index} className="input-group">
          <input
            type="text"
            value={text}
            onChange={(e) => handleWhyChange(index, e.target.value)}
            placeholder="Enter here"
            required
          />
          <button className="delete-button" onClick={() => removeWhy(index)}>
            <FaTimes />
          </button>
        </div>
      ))}
      <button className="add-button" onClick={addWhy}>
        Add Another Item
      </button>

      {/* Prakriti Impact Section */}
      <h2>Prakriti Impact</h2>
      <div className="prakriti-impact-container">
        {["vata", "kapha", "pitta"].map((type) => (
          <div key={type} className="prakriti-impact">
            <label>
              {type.charAt(0).toUpperCase() + type.slice(1)}
              <span>*</span>
            </label>
            <select
              value={prakritiImpact[type]}
              onChange={(e) => handlePrakritiChange(type, e.target.value)}
              required
            >
              <option value="">Select</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            <label>
              {type.charAt(0).toUpperCase() + type.slice(1) + " Reason "}
              <span>*</span>
            </label>
            <input
              type="text"
              value={prakritiImpact[`${type}Reason`]}
              onChange={(e) =>
                handlePrakritiChange(`${type}Reason`, e.target.value)
              }
              placeholder="Type here..."
              required
            />
          </div>
        ))}
      </div>

      {/* Benefits Section */}
      <h2>Benefits</h2>
      {benefits.map((text, index) => (
        <div key={index} className="input-group">
          <div className="emoji-container">
            <button
              className="emoji-button"
              onClick={() =>
                setOpenPickerIndex(openPickerIndex === index ? null : index)
              }
            >
              <span>{benefitEmojis[index] || "😊"}</span>
              {!benefitEmojis[index] && (
                <span className="emoji-label">Add Emoji</span>
              )}
            </button>

            {openPickerIndex === index && (
              <div className="emoji-picker-wrapper">
                <EmojiPicker
                  onEmojiClick={(emojiData) => {
                    const updated = [...benefitEmojis];
                    updated[index] = emojiData.emoji;
                    setBenefitEmojis(updated);
                    setOpenPickerIndex(null); // close after choosing
                  }}
                />
              </div>
            )}
          </div>

          <input
            type="text"
            value={text}
            onChange={(e) => handleBenefitChange(index, e.target.value)}
            placeholder="Type benefit here..."
            required
          />
          <button
            className="delete-button"
            onClick={() => removeBenefit(index)}
          >
            <FaTimes />
          </button>
        </div>
      ))}

      <button className="add-button" onClick={addBenefit}>
        Add Another Item
      </button>
    </div>
  );
};

export default Benefits;
