"use client";
import React from "react";
import { Container } from "@/components/Container";
import { Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/react";
import { ChevronUpIcon } from "@heroicons/react/24/solid";

export const Faq = () => {
  return (
    <Container className="!p-0">
      <div className="w-full max-w-2xl p-2 mx-auto rounded-2xl">
        {faqdata.map((item) => (
          <div key={item.question} className="mb-5">
            <Disclosure>
              {({ open }) => (
                <>
                  <DisclosureButton className="flex items-center justify-between w-full px-4 py-4 text-lg text-left text-gray-800 rounded-lg bg-gray-50 hover:bg-gray-100 focus:outline-none focus-visible:ring focus-visible:ring-emerald-100 focus-visible:ring-opacity-75 dark:bg-trueGray-800 dark:text-gray-200">
                    <span>{item.question}</span>
                    <ChevronUpIcon
                      className={`${open ? "transform rotate-180" : ""
                        } w-5 h-5 text-emerald-500`}
                    />
                  </DisclosureButton>
                  <DisclosurePanel className="px-4 pt-4 pb-2 text-gray-500 dark:text-gray-300">
                    {item.answer}
                  </DisclosurePanel>
                </>
              )}
            </Disclosure>
          </div>
        ))}
      </div>
    </Container>
  );
}

const faqdata = [
  {
    question: "How do I know if my house is historic?",
    answer: "Eligibility depends on whether your home meets specific historical criteria and retains sufficient physical integrity to convey its historical character. Your home must qualify under at least one of five designation criteria established by the San Diego Historical Resources Board.",
  },
  {
    question: "How long does the historic designation process take?",
    answer: "From start to finish, expect about 3-4 months for a straightforward application. This includes research, report preparation, city review, and final submittal of your application. After submittal, you will receive a hearing date from the Historical Resources Board to determine final designation. Many consultants and firms offer timelines as long as two years for this process.",
  },
  {
    question: "How much will I save on my property taxes with the Mills Act?",
    answer:
      "Typically, property owners can expect a 20% to 70% savings on their property taxes. Under State law, the lesser of 1) the current market value, 2) the Proposition 13 value, or 3) the restricted Mills Act value will be used to calculate your property taxes. It is possible that the Proposition 13 value may be lower than the restricted value, and the property would receive no property tax benefit.",
  },
  {
    question: "How much will the process of historic designation and Mills Act cost?",
    answer:
      "The application fee for Individual Historic Resource Nomination is $3,444.36. The one-time application fee for the Mills Act is $1,334.24. I will work with you to determine a consultant's fee based on the complexity of your case.",
  },
  {
    question: "What are the benefits and restrictions of historic designation?",
    answer:
      "Historic designation in San Diego offers benefits like reduced property taxes through the Mills Act, increased property values, and flexibility for rehabilitation through the State Historic Building Code. However, it also imposes restrictions, including a perpetual obligation to maintain and rehabilitate the property according to federal and state standards and city ordinances, and specific requirements for work on designated structures.",
  },
];
