import React from "react";

const Card = (props) => {
  return (
    <div className="flex justify-center p-4">
      <div className="bg-gradient-to-br from-amber-100 to-amber-300 shadow-xl rounded-3xl overflow-hidden w-64 transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
        <img
          src={props.img}
          className="w-48 h-48 object-cover mx-auto rounded-full mt-4 border-4 border-white shadow-lg"/>
        <div className="p-6 text-center">
          <h2 className="text-xl font-extrabold text-gray-900 mb-2">
            {props.name}
          </h2>
          <p className="text-sm text-gray-700 mb-1">
            <span className="font-semibold">Class:</span> {props.class}
          </p>
          <p className="text-sm text-gray-700 mb-1">
            <span className="font-semibold">Roll No:</span> {props.rollno}
          </p>
          <p className="text-sm text-gray-700">
            <span className="font-semibold">Section:</span> {props.section}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Card;


