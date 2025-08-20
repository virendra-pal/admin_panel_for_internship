import SearchBar from "../SearchBar/SearchBar";
import IngredientsTable from "../IngredientsTable/IngredientsTable";
import "./MainContent.css";

function MainContent() {
  return (
    <div className="main-content-container">
      <div className="ingredients-header">Ingredient</div>
      <main className="main-content">
        <SearchBar />
        <IngredientsTable />
      </main>
    </div>
  );
}

export default MainContent;