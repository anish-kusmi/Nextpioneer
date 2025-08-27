import React from "react";

const CardComponent = (props) => {
  return (
    <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-md p-4 hover:shadow-lg transition duration-300">
       {props.image && (
        <img
          src={props.image}
          alt={props.name}
          className="w-full h-48 object-cover rounded-t-lg mb-4"
        />
      )}
      <h2 className="text-xl font-semibold text-gray-800">{props.name}</h2>
      <p className="text-gray-600 text-sm mt-1">{props.category}</p>
      <p className="mt-2 text-gray-700">{props.description}</p>

      <div className="mt-4 flex justify-between items-center">
        <span className="text-lg font-bold text-green-600">₹{props.price}</span>
        <span
          className={`px-3 py-1 rounded-full text-sm ${
            props.availability ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
          }`}
        >
          {props.availability ? "Available" : "Out of Stock"}
        </span>
      </div>
    </div>
  );
};

export default CardComponent;
