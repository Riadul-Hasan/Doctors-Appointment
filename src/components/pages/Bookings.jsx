import React from "react";

const Bookings = () => {
  return (
    <>
      <div className="text-center py-20 space-y-8">
        <h1 className="text-5xl font-bold ">
          You Have not Booked any appointed yet
        </h1>
        <p className="font-semibold text-gray-500">
          Our playform connects you with verified experienced doctors across
          various specialities - all at your convenience.
        </p>
        <button className="btn btn-primary text-white rounded-4xl px-6 bg-blue-500 hover:bg-amber-500 hover:text-black  border-none">
          Book an Appointment
        </button>
      </div>
    </>
  );
};

export default Bookings;
