import React, { useState } from "react";
import "./FilterSidebarComponent.css";

const FilterSidebarComponent = ({ onTypeChange, selectedTypes }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const bookTypes = [
    { id: "economics", label: "Economics" },
    { id: "policy", label: "Policy" },
    { id: "religions", label: "Religions" }
  ];

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <>
      <button className="sidebar-toggle-btn" onClick={toggleSidebar}>
        {isSidebarOpen ? "Close Filters" : "Open Filters"}
      </button>
      
      <div className={`sidebar ${isSidebarOpen ? "sidebar-open" : ""}`}>
        <button className="sidebar-close-btn" onClick={toggleSidebar}>
          ×
        </button>
        
        <h2>Filter by Type</h2>
        {bookTypes.map((type) => (
          <div key={type.id} className="checkbox-container">
            <input
              type="checkbox"
              id={type.id}
              value={type.id}
              checked={selectedTypes.includes(type.id)}
              onChange={onTypeChange}
            />
            <label htmlFor={type.id}>{type.label}</label>
          </div>
        ))}
      </div>
    </>
  );
};

export default FilterSidebarComponent;
