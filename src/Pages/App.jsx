import Navbar from "../components/Layout/Navbar";
import Home from "../components/Layout/Home";
import TechStack from "../components/Layout/TechStack";
import Project from "../components/Layout/Project";
import Contact from "../components/Layout/Contact";
import Footer from "../components/Layout/Footer";

const App = () => {
  return <div className="bg-stone-100 dark:bg-slate-800 min-h-screen w-full overflow-x-clip">
    <Navbar></Navbar>
    <Home></Home>
    <TechStack></TechStack>
    <Project></Project>
    <Contact></Contact>
    <Footer></Footer>
  </div>;
};

export default App; 