import Navbar from "../components/Layout/Navbar";
import Home from "../components/Layout/Home";

const App = () => {
  return <div className="bg-stone-100 dark:bg-slate-800 min-h-screen w-full">
    <Navbar></Navbar>
    <Home></Home>
  </div>;
};

export default App; 