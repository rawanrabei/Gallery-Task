import React from "react";

const Gallery = ({ item }) => {
  return (
    <div
      className={
        "flex flex-row flex-wrap gap-4 justify-center items-center p-4 bg-gray-100 rounded-lg shadow-md m-4 w-1/4 "
      }
    >
      <h1>{item.title}</h1>
      <p>{item.category}</p>
    </div>
  );
};

export default Gallery;
