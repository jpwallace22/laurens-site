import React from "react";
import { Container } from "@/components/Container";
import { MailtoLink } from "./MailtoLink";

export const Cta = () => {
  return (
    <Container>
      <div className="flex flex-wrap items-center justify-between w-full max-w-4xl gap-5 mx-auto text-white bg-emerald-600 px-7 py-7 lg:px-12 lg:py-12 lg:flex-nowrap rounded-xl">
        <div className="flex-grow text-center lg:text-left">
          <h2 className="text-2xl font-medium lg:text-3xl">
            Email me to book a free consultation.
          </h2>
          <p className="mt-2 font-medium text-white text-opacity-90 lg:text-xl">
            We’ll discuss your project and plan for potential historic designation.
          </p>
        </div>
        <div className="flex-shrink-0 w-full text-center lg:w-auto">
          <MailtoLink email="laurenashleyhorne@gmail.com" subject="Mills Act Consultation" body={`Name:\nPhone Number:\nProperty Address:\n\nTell me a bit about your home and/or project:`} />
        </div>
      </div>
    </Container>
  );
};
