import React from "react";
import Navbar from "../components/home/navbar/Navbar";
import { Outlet, ScrollRestoration } from "react-router";
import Footer from "../components/footer/Footer";
import { ToastContainer } from "react-toastify";

const Root = () => {
  return (
    <>
      <Navbar></Navbar>
      <ToastContainer />

      <div className="min-h-[calc(100vh-330px)] ">
        <Outlet></Outlet>
      </div>
      <ScrollRestoration></ScrollRestoration>
      <Footer></Footer>
    </>
  );
};

export default Root;
