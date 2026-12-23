import Menu from "../Fragments/Menu";
import Logo from "../Fragments/Logo";

const Navbar = () => {
  return (
    <nav className="flex items-center px-30 py-4 border-b border-slate-400 dark:border-slate-600 justify-between">
      <Logo>DAW</Logo>
      <Menu></Menu>
    </nav>
  );
};

export default Navbar;