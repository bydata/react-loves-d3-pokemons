import { useState } from "react";
import Card from "./Card.jsx";
import SlicerItem from "./SlicerItem.jsx";
import data from "./data/pokemons.js";
import "./style.css";

// unique list of Pokemon types
const pokemon_types = [...new Set(data.map(elem => elem.type))];
  
const App = () => {
  // empty array = show all types
  const [selectedTypes, setSelectedTypes] = useState([]);

  const toggleType = (type) => {
    setSelectedTypes((prev) =>
      prev.includes(type)
        ? prev.filter((t) => t !== type) // remove
        : [...prev, type]                // add
    );
  };

  const filteredData =
    selectedTypes.length === 0
      ? data
      : data.filter((d) => selectedTypes.includes(d.type));

  return (
    <div>
    <h1>Pokemons</h1>
    <div>Click on a Pokemon type to filter:</div>
    <div className="slicer">
      {pokemon_types.map( (item) => (
        <SlicerItem
          key={item}
          type={item}
          active={selectedTypes.length === 0 || selectedTypes.includes(item)}
          onClick={() => toggleType(item)}
        />
      ))}
    </div>

    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      {filteredData.map((d) => (
        <Card key={d.id} type={d.type} data={d} />
      ))}
      
      </div>
    </div>
  );
};

export default App;