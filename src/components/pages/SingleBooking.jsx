import React from "react";

const SingleBooking = ({ doctor }) => {
  const { name, education, consultationFee } = doctor;
  return (
    <>
      <div className="flex justify-between items-center border-b  border-dashed pb-4">
        <div>
          <h2 className="font-bold text-lg">{name}</h2>
          <p className="py-2 text-gray-600 font-semibold">{education}</p>
        </div>
        <div>
          <h3 className="font-semibold">{consultationFee}</h3>
        </div>
      </div>

      <button className="btn  mt-4 w-full rounded-4xl text-lg font-semibold bg-white border-red-500 shadow-md shadow-red-100 text-[#FF0000] hover:bg-red-400 hover:text-white">
        Cancel Appointment
      </button>
    </>
  );
};

export default SingleBooking;
