import React from "react";
import Hero from "../header/Hero";
import Container from "../doctors_container/Container";
import { useLoaderData } from "react-router";
import ShowCount from "../../count_section/ShowCount";

const Home = () => {
  const data = useLoaderData();
  // console.log(data);
  return (
    <div>
      <Hero></Hero>
      <Container data={data}></Container>
      <div className="container mx-auto text-center pt-20 pb-10">
        <h2 className="text-4xl font-bold py-2">
          We Provide Best Medical Services
        </h2>
        <p>
          Our platform connects you with verified, experienced doctors across
          various specialties — all at your convenience.{" "}
        </p>
      </div>
      <div className="container mx-auto ">
        <ShowCount></ShowCount>
      </div>
    </div>
  );
};

export default Home;
