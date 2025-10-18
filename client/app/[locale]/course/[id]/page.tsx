'use client'
import React from "react";
import CourseDetailsPage from "../../../components/Course/CourseDetailsPage";

type Props = {
  params: {
    locale: string;
    id: string;
  };
};

const Page = ({ params }: Props) => {
    return (
        <div>
            <CourseDetailsPage id={params.id} />
        </div>
    )
}

export default Page; 