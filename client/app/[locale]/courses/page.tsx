"use client";
import React, { Suspense } from "react";
import CoursesPageContent from "../../courses/CoursesPageContent";
import Loader from "../../components/Loader/Loader";

export const dynamic = 'force-dynamic';

type Props = {
  params: {
    locale: string;
  };
};

const Page: React.FC<Props> = ({ params }) => {
  return (
    <div>
      <Suspense fallback={<Loader />}>
        <CoursesPageContent />
      </Suspense>
    </div>
  );
};

export default Page; 