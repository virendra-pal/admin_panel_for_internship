import { useState } from "react";
import khus_khus from "../../assets/khus_khus.webp";
import rakta_chandan from "../../assets/rakta_chandan.jpg";
import swarn_bhashm from "../../assets/swarn_bhashm.webp";
import giloy from "../../assets/giloy.webp";
import bhringraj from "../../assets/bhringraj.webp";
import "./IngredientsTable.css";

function IngredientsTable() {
  const ingredients = [
    {
      name: "Khus Khus",
      description:
        "A versatile herb that enhances fertility and aids in treating insomnia...",
      status: "Active",
      image: <img src={khus_khus} alt="Khus Khus" />,
    },
    {
      name: "Rakta Chandan",
      description:
        "Also known as Red Sandalwood, this herb is prized for its skin-enhancing properties...",
      status: "Active",
      image: <img src={rakta_chandan} alt="Rakta Chandan" />,
    },
    {
      name: "Swarn Bhashm",
      description:
        "A metallic preparation in Ayurveda, believed to enhance stamina and strength...",
      status: "Active",
      image: <img src={swarn_bhashm} alt="Swarn Bhashm" />,
    },
    {
      name: "Giloy",
      description: "A powerful immunomodulator that boosts overall immunity...",
      status: "Active",
      image: <img src={giloy} alt="Giloy" />,
    },
    {
      name: "Bhringraj",
      description:
        'Known as the "King of Hair", this herb is renowned for preventing hair loss...',
      status: "Active",
      image: <img src={bhringraj} alt="Bhringraj" />,
    },
    {
      name: "Swarn Bhashm",
      description:
        "A metallic preparation in Ayurveda, believed to enhance stamina and strength...",
      status: "Active",
      image: <img src={swarn_bhashm} alt="Swarn Bhashm" />,
    },
    {
      name: "Giloy",
      description: "A powerful immunomodulator that boosts overall immunity...",
      status: "Active",
      image: <img src={giloy} alt="Giloy" />,
    },

    {
      name: "Khus Khus",
      description:
        "A versatile herb that enhances fertility and aids in treating insomnia...",
      status: "Active",
      image: <img src={khus_khus} alt="Khus Khus" />,
    },
    {
      name: "Rakta Chandan",
      description:
        "Also known as Red Sandalwood, this herb is prized for its skin-enhancing properties...",
      status: "Active",
      image: <img src={rakta_chandan} alt="Rakta Chandan" />,
    },
    {
      name: "Bhringraj",
      description:
        'Known as the "King of Hair", this herb is renowned for preventing hair loss...',
      status: "Active",
      image: <img src={bhringraj} alt="Bhringraj" />,
    },
    {
      name: "Rakta Chandan",
      description:
        "Also known as Red Sandalwood, this herb is prized for its skin-enhancing properties...",
      status: "Active",
      image: <img src={rakta_chandan} alt="Rakta Chandan" />,
    },
    {
      name: "Swarn Bhashm",
      description:
        "A metallic preparation in Ayurveda, believed to enhance stamina and strength...",
      status: "Active",
      image: <img src={swarn_bhashm} alt="Swarn Bhashm" />,
    },

    {
      name: "Khus Khus",
      description:
        "A versatile herb that enhances fertility and aids in treating insomnia...",
      status: "Active",
      image: <img src={khus_khus} alt="Khus Khus" />,
    },
    {
      name: "Bhringraj",
      description:
        'Known as the "King of Hair", this herb is renowned for preventing hair loss...',
      status: "Active",
      image: <img src={bhringraj} alt="Bhringraj" />,
    },
    {
      name: "Giloy",
      description: "A powerful immunomodulator that boosts overall immunity...",
      status: "Active",
      image: <img src={giloy} alt="Giloy" />,
    },
    {
      name: "Giloy",
      description: "A powerful immunomodulator that boosts overall immunity...",
      status: "Active",
      image: <img src={giloy} alt="Giloy" />,
    },
    {
      name: "Swarn Bhashm",
      description:
        "A metallic preparation in Ayurveda, believed to enhance stamina and strength...",
      status: "Active",
      image: <img src={swarn_bhashm} alt="Swarn Bhashm" />,
    },
    {
      name: "Bhringraj",
      description:
        'Known as the "King of Hair", this herb is renowned for preventing hair loss...',
      status: "Active",
      image: <img src={bhringraj} alt="Bhringraj" />,
    },
    {
      name: "Khus Khus",
      description:
        "A versatile herb that enhances fertility and aids in treating insomnia...",
      status: "Active",
      image: <img src={khus_khus} alt="Khus Khus" />,
    },
    {
      name: "Rakta Chandan",
      description:
        "Also known as Red Sandalwood, this herb is prized for its skin-enhancing properties...",
      status: "Active",
      image: <img src={rakta_chandan} alt="Rakta Chandan" />,
    },
  ];

  const itemsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(ingredients.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = ingredients.slice(startIndex, ingredients.length);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  return (
    <>
      <table className="ingredients-table">
        <thead>
          <tr>
            <th>Ingredients</th>
            <th>Description</th>
            <th className="status">Status</th>
          </tr>
        </thead>
      </table>

      <div className="scroll-container">
        <table className="ingredients-table">
          <tbody>
            {currentItems.map((ingredient, index) => (
              <tr key={index}>
                <td>
                  <label className="ingredient-label">
                    <input type="checkbox" className="ingredient-checkbox" />
                    <span className="ingredient-icon">{ingredient.image}</span>
                    {ingredient.name}
                  </label>
                </td>
                <td>{ingredient.description}</td>
                <td className="ingredient-status">{ingredient.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <button className="arrow" onClick={() => goToPage(currentPage - 1)}>
          &lt;
        </button>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            className={`page-number ${currentPage === i + 1 ? "active" : ""}`}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
        <button className="arrow" onClick={() => goToPage(currentPage + 1)}>
          &gt;
        </button>
      </div>
    </>
  );
}

export default IngredientsTable;
