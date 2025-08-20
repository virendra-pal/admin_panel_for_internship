import React, { useState } from "react";
import "./AddIngredients.css";
import ProgressBar from "../ProgressBar/ProgressBar";
import GeneralInformation from "../GeneralInformation/GeneralInformation";
import SaveAndNext from "../SaveAndNext/SaveAndNext";
import Benefits from "../Benefits/Benefits";
import Properties from "../Properties/Properties";
import Other from "../Other/Other";

function AddIngredients() {
  const [next, setNext] = useState(0);

  return (
    <div className="add-ingredients">
      <ProgressBar currentStep={next + 1} />
      <div className="add-ingredient-container">
        {next === 0 && <GeneralInformation />}
        {next === 1 && <Benefits />}
        {next === 2 && <Properties />}
        {next === 3 && <Other />}
        <SaveAndNext setNext={setNext} />
      </div>
    </div>
  );
}

export default AddIngredients;
