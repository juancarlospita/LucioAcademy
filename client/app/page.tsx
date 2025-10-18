"use client";
import React, { FC, useEffect, useState } from "react";
import {Heading} from "./utils/Heading";
import Header from "./components/Header";
import Hero from "./components/Route/Hero";
import Courses from "./components/Route/Courses";
import Reviews from "./components/Route/Reviews";
import FAQ from "./components/FAQ/FAQ";
import Footer from "./components/Footer";

interface Props {}

const Page: FC<Props> = (props) => {
  const [open, setOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(0);
  const [route, setRoute] = useState("Login");

  return (
    <div>
      <Heading
        title="Lucio Academy - Academia de Trading"
        description="Aprende trading desde cero hasta experto con la mejor academia de trading en español. Cursos certificados, soporte 24/7 y comunidad de traders profesionales."
        keywords="trading,forex,bolsa,mercados financieros,análisis técnico,análisis fundamental,lucio academy,curso trading,aprender trading"
      />
      <Header
        open={open}
        setOpen={setOpen}
        activeItem={activeItem}
        setRoute={setRoute}
        route={route}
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