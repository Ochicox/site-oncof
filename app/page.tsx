import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Courses from "@/components/Courses";
import About from "@/components/About";
import Certificate from "@/components/Certificate";
import Footer from "@/components/Footer";

// Ordem das seções da página — mova/remova componentes aqui
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Courses />
        <About />
        <Certificate />
      </main>
      <Footer />
    </>
  );
}
