import { FaChevronLeft } from "react-icons/fa";
import logo from "../../assets/logo.png";
import profile from "../../assets/profile.png";
import "./Header.css";

function Header() {
  return (
    <header className="app-header">
      <div className="logo">
        <div className="back-arrow">
          <FaChevronLeft />
        </div>
        <div className="amrutam">
          <img src={logo} alt="" />
          <h1>AMRUTAM</h1>
        </div>
      </div>
      <div class="profile-card">
        <div class="profile-info">
          <h2>Name</h2>
          <p>Department</p>
        </div>
        <img src={profile} alt="Profile" class="profile-pic" />
      </div>
    </header>
  );
}

export default Header;
