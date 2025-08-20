import { React, useState} from "react";
import { FiImage } from "react-icons/fi";
import './GeneralInformation.css';

const GeneralInformation = () => {
  
  const [ingredientName, setIngredientName] = useState("");
  const [scientificName, setScientificName] = useState("");
  const [sanskritName, setSanskritName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      ingredientName,
      scientificName,
      sanskritName,
      description,
      image,
    });
  };

  return (
      <form className="add-ingredient-form" onSubmit={handleSubmit}>
        <h3 className="form-title">General Information</h3>

        <div className="form-row form-col">
          <div className="form-group ">
            <label>
              Ingredient Name<span>*</span>
            </label>
            <input
              type="text"
              value={ingredientName}
              onChange={(e) => setIngredientName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>
              Scientific Name<span>*</span>
            </label>
            <input
              type="text"
              value={scientificName}
              onChange={(e) => setScientificName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>
              Sanskrit Name<span>*</span>
            </label>
            <input
              type="text"
              value={sanskritName}
              onChange={(e) => setSanskritName(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group form-column">
            <label>
              Ingredient Description<span>*</span>
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>

        <div className="form-group full-width">
          <input
            type="file"
            id="fileUpload"
            onChange={handleImageUpload}
            hidden
          />
          <label htmlFor="fileUpload" className="upload-label">
            {imagePreview ? (
              <img src={imagePreview} alt="Preview" className="image-preview" />
            ) : (
              <FiImage size={24} />
            )}

            <span>{image ? image.name : "Upload Image"}</span>
          </label>
        </div>
      </form>
  );
};

export default GeneralInformation;
