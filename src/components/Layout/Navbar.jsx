import Menu from "../Fragments/Menu";
import Logo from "../Fragments/Logo";
import Theme from "../Fragments/ThemeTheme";

const Navbar = () => {
  return (
    <nav className="flex items-center px-50  py-5 border-b bg-white dark:bg-gray-800 border-slate-400 dark:border-slate-600 justify-between">
      <Logo>DAW</Logo>
      <Menu></Menu> 
      <Theme></Theme>
    </nav>
  );
};

export default Navbar;