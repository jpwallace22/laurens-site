import {
  UserIcon,
  HomeIcon,
  MagnifyingGlassIcon,
  DocumentIcon,
} from "@heroicons/react/24/solid";

import benefitOneImg from "../../public/img/victorian.png";
import benefitTwoImg from "../../public/img/benefit-two.png";

const benefitOne = {
  preTitle: "Want to apply for Mills Act in San Diego?",
  title: "I can manage your historic designation process",
  desc: "As the homeowner, you can be as hands-on (or hands-off!) as you want to be in the project. I will research your home and its historical context, track down all necessary documents, and compile the findings into a report to submit for historical home designation in San Diego. I offer a competitive fee, fast turnaround, and transparent communication.",
  image: benefitOneImg,
  bullets: [
    {
      title: "Consultation",
      desc: "I will bridge the gap between your love for your home and the city's technical requirements for preservation. I’ll take the story of your house — its architecture, history, and inhabitants — and translate it into the documentation required by the Historic Resources Board.",
      icon: <UserIcon />,
    },
    {
      title: "Research",
      desc: "To establish your home's historical significance, I'll track down records from multiple city departments, old directories, newspaper archives, maps, and building permits to piece together its architectural context and history.",
      icon: <MagnifyingGlassIcon />,
    },
    {
      title: "Historic Nomination Report",
      desc: "The HRB requires a thorough report that follows specific documentation standards, including detailed architectural descriptions, proper terminology, historical context demonstrating significance under the city's criteria, and a bibliography.",
      icon: <DocumentIcon />,
    },
    {
      title: "Mills Act Applications",
      desc: "Once your home is officially designated, I'll complete a submission on your behalf for the Mills Act program agreement. This is a legal contract that binds you to maintain your historical property — and gives you a tax benefit to help you do so.",
      icon: <HomeIcon />,
    },
  ],
};

const benefitTwo = {
  title: "Offer more benefits here",
  desc: "You can use this same layout with a flip image to highlight your rest of the benefits of your product. It can also contain an image or Illustration as above section along with some bullet points.",
  image: benefitTwoImg,
  bullets: [
    {
      title: "Mobile Responsive Template",
      desc: "Nextly is designed as a mobile first responsive template.",
    },
    {
      title: "Powered by Next.js & TailwindCSS",
      desc: "This template is powered by latest technologies and tools.",
    },
    {
      title: "Dark & Light Mode",
      desc: "Nextly comes with a zero-config light & dark mode. ",
    },
  ],
};


export { benefitOne, benefitTwo };
