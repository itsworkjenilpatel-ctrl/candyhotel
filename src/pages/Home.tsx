import Header from "../components/Header";
import Hero from "../components/Hero";
import Welcome from "../components/Welcome";
import Highlights from "../components/Highlights";
import Rooms from "../components/Rooms";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Welcome />
        <Highlights />
        <Rooms />
      </main>
      <Footer />
    </>
  );
}

export default Home;
