import { FaSearch, FaDownload, FaUpload } from "react-icons/fa";
import "./SearchBar.css";

function SearchBar() {
  return (
    <div className="search-bar-container">
      <div className="search-bar">
        <div className="ingredients-list">
          <h4>Ingredients List</h4>
        </div>
        <div className="search-input">
          <FaSearch className="search-icon" />
          <input type="text" placeholder="Search here" />
        </div>
        <button>+</button>
      </div>
      <div className="status-icons">
        <div className="icon-row">
          <div className="icon-container">
            <FaDownload className="icon" />
          </div>
          <div className="icon-container">
            <FaUpload className="icon" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default SearchBar;