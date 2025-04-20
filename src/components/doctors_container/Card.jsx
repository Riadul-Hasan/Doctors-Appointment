import React from "react";

const Card = ({ doctor }) => {
  console.log(doctor);
  const { image } = doctor;
  return (
    <div className="card bg-base-100 p-6   shadow-sm">
      <figure className="">
        <img className="h-80 w-full  object-contain" src={image} alt="Shoes" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">Card Title</h2>
        <p>
          A card component has a figure, a body part, and inside body there are
          title and actions parts
        </p>
        <div className="card-actions justify-end">
          <button className="btn btn-primary">Buy Now</button>
        </div>
      </div>
    </div>
  );
};

export default Card;
