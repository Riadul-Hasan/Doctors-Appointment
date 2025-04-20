import React from "react";
import Hero from "../header/Hero";
import Container from "../doctors_container/Container";
import { useLoaderData } from "react-router";

const Home = () => {
  const data = useLoaderData();
  // console.log(data);
  return (
    <div>
      <Hero></Hero>
      <Container data={data}></Container>
    </div>
  );
};

export default Home;
