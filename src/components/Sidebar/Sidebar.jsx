import {
  FaTachometerAlt,
  FaUserMd,
  FaUsers,
  FaCalendarAlt,
  FaTags,
  FaWallet,
  FaUndo,
  FaChevronRight,
} from "react-icons/fa";
import { BiCategoryAlt } from "react-icons/bi";
import { MdOutlineExtension } from "react-icons/md";
import { useState } from "react";
import "./Sidebar.css";

function Sidebar({ingredientsList, setIngredientsList, addIngredients, setAddIngredients}) {

  const [openMenu, setOpenMenu] = useState("");
  
  return (
    <aside className="sidebar">
      <ul className="menu">
        <li className="menu-item">Menu</li>
        <li className="menu-item">
          <FaTachometerAlt /> Dashboard
          <FaChevronRight className="chevron" />
        </li>
        <li className="menu-item">
          <FaUserMd /> Doctor
          <FaChevronRight className="chevron" />
        </li>
        <li className="menu-item">
          <FaUsers /> Patients
          <FaChevronRight className="chevron" />
        </li>
        <li className="menu-item">
          <FaCalendarAlt /> Appointment
          <FaChevronRight className="chevron" />
        </li>
        <li className="menu-item">
          <BiCategoryAlt /> Specialties
          <FaChevronRight className="chevron" />
        </li>
 
        <li
          className="menu-item"
          onClick={() => setOpenMenu(openMenu === "Ingredients" ? "" : "Ingredients")}
        >
          <BiCategoryAlt /> Ingredients
          <FaChevronRight 
            className={`chevron ${openMenu === "Ingredients" ? "rotate" : ""}`}
          />
        </li>
        {openMenu === "Ingredients" && (
          <ul className="submenu">
            <li
              onClick={() => {
                setIngredientsList(ingredientsList === "IngredientsList" ? "" : "IngredientsList");
                setAddIngredients("");
              }}
              className={`${ingredientsList === "IngredientsList" ? "active" : ""}`}
            >
              Ingredients List
            </li>
            <li
              onClick={() => {
                setAddIngredients(addIngredients === "AddIngredients" ? "" : "AddIngredients");
                setIngredientsList("");
              }}
              className={`${addIngredients === "AddIngredients" ? "active" : ""}`}
            >
              Add Ingredients
            </li>
          </ul>
        )}

        <li className="menu-item">
          <FaTags /> Coupons
          <FaChevronRight className="chevron" />
        </li>
        <li className="menu-item">
          <FaCalendarAlt /> Concerns
          <FaChevronRight className="chevron" />
        </li>
        <li className="menu-item">
          <FaCalendarAlt /> Referral
          <FaChevronRight className="chevron" />
        </li>
        <li className="menu-item">
          <MdOutlineExtension /> Customizations
          <FaChevronRight className="chevron" />
        </li>
        <li className="menu-item">
          <FaWallet /> Wallet
          <FaChevronRight className="chevron" />
        </li>
        <li className="menu-item">
          <FaUndo /> Refund
          <FaChevronRight className="chevron" />
        </li>
      </ul>
    </aside>
  );
}

export default Sidebar;
