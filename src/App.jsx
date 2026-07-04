import { useState } from "react";
import Gallery from "./Components/Gallery";
import Buttons from "./Components/Buttons";

function App() {
  const items = [
    { id: 1, title: "Sunset", category: "Nature" },
    { id: 2, title: "City", category: "Urban" },
    { id: 3, title: "Forest", category: "Nature" },
    { id: 4, title: "Portrait", category: "People" },
  ];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredItems =
    selectedCategory === "All"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <>
      <Buttons
        categories={["All", "Nature", "Urban", "People", "Forest"]}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
      {filteredItems.length > 0 ? (
        <div className="flex flex-row flex-wrap gap-4 justify-center items-center p-4 bg-gray-100 rounded-lg shadow-md m-4">
          {filteredItems.map((item) => (
            <Gallery key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <h1 className=" p-4 bg-gray-100 rounded-lg shadow-md m-4 w-1/4">
          No items found
        </h1>
      )}
    </>
  );
}

export default App;
