import React from "react";
import Card from "./Card";

const Container = ({ data }) => {
  //   console.log(data);
  return (
    <div>
      <div className="text-center mt-20 py-6">
        <h1 className="text-5xl">Our Best Doctors</h1>
        <p className="w-2/4 mx-auto py-6 text-gray-500">
          Our platform connects you with verified, experienced doctors across
          various specialties — all at your convenience. Whether it's a routine
          checkup or urgent consultation, book appointments in minutes and
          receive quality care you can trust.
        </p>
      </div>

      {/* single card loop */}
      <div className="container mx-auto grid grid-cols-3 gap-4 py-8">
        {data.map((doctor) => (
          <Card doctor={doctor}></Card>
        ))}
      </div>
    </div>
  );
};

export default Container;
