import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Card from "./components/Card";

function App() {
  return (
    <>
      <Navbar />
      <div className="cards w-full flex flex-wrap justify-center gap-4 py-4 px-2">
        <Card title=" Card1 Title" desc="Card1 Description" />
        <Card title=" Card2 Title" desc="Card2 Description" />
        <Card title=" Card2 Title" desc="Card2 Description" />
        <Card title=" Card2 Title" desc="Card2 Description" />
      </div>
      <Footer />
    </>
  );
}

export default App;
