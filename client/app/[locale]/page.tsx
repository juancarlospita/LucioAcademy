"use client";

import React, { FC, useState } from "react";
import Header from "../components/Header";
import Hero from "../components/Route/Hero";
import Courses from "../components/Route/Courses";
import Reviews from "../components/Route/Reviews";
import FAQ from "../components/FAQ/FAQ";
import Footer from "../components/Footer";

interface Props {
  params: {
    locale: string;
  };
}

const Page: FC<Props> = ({ params }) => {
  const [open, setOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(0);
  const [route, setRoute] = useState("Login");

  return (
    <div>
      <Header
        open={open}
        setOpen={setOpen}
        activeItem={activeItem}
        setRoute={setRoute}
        route={route}
        locale={params.locale}
      />
      <Hero />
      <Courses />
      <Reviews />
      <FAQ />
      <Footer />
    </div>
  );
};

export default Page; 