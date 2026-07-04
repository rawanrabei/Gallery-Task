const Buttons = ({ categories, selectedCategory, setSelectedCategory }) => {
  return (
    <div className="flex flex-row flex-wrap gap-4 justify-center items-center p-4 bg-gray-100 rounded-lg shadow-md m-4">
      {categories.map((category) => (
        <button
          key={category}
          className={`p-2 rounded-lg shadow-md cursor-pointer ${
            selectedCategory === category
              ? "bg-blue-500 text-white"
              : "bg-gray-300 text-gray-700"
          }`}
          onClick={() => setSelectedCategory(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default Buttons;
