import React from "react";
import { FaChevronLeft, FaCheck } from "react-icons/fa";
import "./ProgressBar.css";

const ProgressBar = ({ currentStep }) => {
  const steps = [
    { number: "01", label: "General information" },
    { number: "02", label: "Benefits" },
    { number: "03", label: "Properties" },
    { number: "04", label: "Other" },
    { number: "05", label: "Overview" },
  ];

  return (
    <div className="progress-bar">
      <div className="current-step">
        Ingredient
        <span>
          <FaChevronLeft />
        </span>
        Add Ingredient
      </div>
      <div className="steps">
        {steps.map((step, index) => {
          const isCompleted = currentStep > index + 1;
          const isActive = currentStep === index + 1;
          const isHighlighted = currentStep >= index + 1;

          return (
            <React.Fragment key={index}>
              <div className={`step ${isHighlighted ? "active" : ""}`}>
                <div className={`step-number ${isCompleted ? "active" : ""} ${isActive ? "current" : ""}`}>
                  {isCompleted ? <FaCheck className="check-icon" /> : step.number}
                </div>
                <div className="step-label">{step.label}</div>
              </div>
              {index < steps.length - 1 && <div className="step-line"></div>}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressBar;