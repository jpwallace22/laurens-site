import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { SectionTitle } from "@/components/SectionTitle";
import { Benefits } from "@/components/Benefits";
import spanishHouse from "../../public/img/spanish.png";
import Image from "next/image";
import { Faq } from "@/components/Faq";
import { Cta } from "@/components/Cta";
import { benefitOne } from "@/components/data";

export default function Home() {
  return (
    <Container>
      <Hero />
      <SectionTitle
        preTitle="I designate and preserve homes"
        title="Is your home historic?"
      >
        If you live in an older home in San Diego, you've probably
        wondered whether your house qualifies as officially <em>"historic"</em>{" "}
        (especially if you've heard about the potential tax benefit
        through the Mills Act program).
        <br />
        <br />
        If you want to find out whether your home qualifies, I can
        manage your historic designation and Mills Act project from
        start to finish. My goal is to uncover and tell your home's story
        in a way that's both personally meaningful and strategically
        sound. I will perform the research, compile a report, and
        navigate the entire submission process on your behalf — and
        do it faster than you'd expect.
      </SectionTitle>

      <Benefits data={benefitOne} />
      {/* <Benefits imgPos="right" data={benefitTwo} /> */}

      {/* <SectionTitle */}
      {/*   preTitle="Watch a video" */}
      {/*   title="Learn how to fullfil your needs" */}
      {/* > */}
      {/*   This section is to highlight a promo or demo video of your product. */}
      {/*   Analysts says a landing page with video has 3% more conversion rate. So, */}
      {/*   don&apos;t forget to add one. Just like this. */}
      {/* </SectionTitle> */}

      {/* <Video videoId="fZ0D0cnR88E" /> */}

      {/* <SectionTitle */}
      {/*   preTitle="Testimonials" */}
      {/*   title="The word on the street" */}
      {/* > */}
      {/*   Testimonials is a great way to increase the brand trust and awareness. */}
      {/*   Use this section to highlight your popular customers. */}
      {/* </SectionTitle> */}
      {/**/}
      {/* <Testimonials /> */}

      <SectionTitle preTitle="Mills Act & Historic Home Designation" title="Frequently Asked Questions">
        Explore answers to common questions about historic designation and the Mills Act process in San Diego
      </SectionTitle>

      <Faq />
      <Image
        src={spanishHouse}
        width="616"
        height="617"
        className="object-cover mx-auto"
        alt="Hero Illustration"
        loading="eager"
        placeholder="blur"
      />

      <Cta />
    </Container>
  );
}
