import React from "react";
import { useLoaderData, useParams } from "react-router";
import { FaRegRegistered } from "react-icons/fa";

const Details = () => {
  const data = useLoaderData();
  const { id } = useParams();
  const doctor = data.find((doc) => doc.id === parseInt(id));
  console.log(doctor);
  const {
    image,
    name,
    education,
    workingAt,
    availability,
    registrationNumber,
    consultationFee,
  } = doctor;

  //   const sli = consultationFee.slice(11, 23);
  //   console.log(sli);
  return (
    <>
      <div className="bg-white container p-20 mx-auto rounded-xl mt-16 text-center">
        <h1 className="text-5xl  font-bold ">Doctor's Profile Details</h1>
        <p className="p-4 text-gray-500 font-semibold">
          Explore detailed information about the doctor’s education,
          specializations, years of experience, and consultation schedule.
          Whether you are seeking expert medical advice or a second opinion,
          here you can find everything you need to make an informed choice for
          your health and well-being.
        </p>
      </div>

      {/* details */}
      <div className="p-8  bg-white mt-16 container mx-auto rounded-xl ">
        <div className="flex flex-col lg:flex-row">
          <img src={image} className="w-2/5 h-2/5 rounded-lg " />
          <div className="w-full px-10">
            <h1 className="text-2xl font-bold">{name}</h1>
            <p className="py-4 font-semibold opacity-70">{education}</p>
            <p className="pb-6 border-b border-gray-400 border-dashed text-gray-500 font-semibold">
              Working at: <br />{" "}
              <span className="font-bold text-black">{workingAt}</span>
            </p>
            <p className="flex items-center gap-2 py-3 font-semibold opacity-70 border-b border-gray-400 border-dashed ">
              <FaRegRegistered />
              {registrationNumber}
            </p>

            <div className="flex gap-6 py-4">
              <p className="font-semibold">Availability: </p>
              <div className="flex gap-2">
                {availability.map((available) => (
                  <p className="px-2 rounded-2xl bg-[#FFF6E6] border text-amber-500 font-semibold border-amber-400">
                    {available}
                  </p>
                ))}
              </div>
            </div>

            <h5 className="font-semibold">
              Consultation Fee:{" "}
              <span className="text-[#176AE5]">{consultationFee}</span>
            </h5>
          </div>
        </div>
      </div>
    </>
  );
};

export default Details;
