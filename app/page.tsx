import Nav from "@/components/Nav";
import CursorGlow from "@/components/CursorGlow";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Leadership from "@/components/Leadership";
import Stack from "@/components/Stack";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Nav />
      <CursorGlow />
      <main>
        <Hero />
        <Work />
        <Experience />
        <About />
        <Leadership />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
