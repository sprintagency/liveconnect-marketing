import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import Directory from "@/components/home/Directory";
import AfterHello from "@/components/home/AfterHello";
import SignalScore from "@/components/home/SignalScore";
import Organizers from "@/components/home/Organizers";
import UseCases from "@/components/home/UseCases";
import Cities from "@/components/home/Cities";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <HowItWorks />
        <Directory />
        <AfterHello />
        <SignalScore />
        <Organizers />
        <UseCases />
        <Cities />
      </main>
      <Footer />
    </>
  );
}
