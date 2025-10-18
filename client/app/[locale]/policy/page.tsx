"use client";
import React, { useState } from "react";
import {Heading} from "../../utils/Heading";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Policy from "../../policy/Policy";

type Props = {
  params: {
    locale: string;
  };
};

const Page = ({ params }: Props) => {
  const [open, setOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(3);
  const [route, setRoute] = useState("Login");

  return (
    <div>
      <Heading
        title="Policy - Elearning"
        description="Elearning is a learning management system for helping programmers."
        keywords="programming,mern"
      />
      <Header
        open={open}
        setOpen={setOpen}
        activeItem={activeItem}
        setRoute={setRoute}
        route={route}
        locale={params.locale}
      />
      <Policy />
      <Footer />
    </div>
  );
};

export default Page; 