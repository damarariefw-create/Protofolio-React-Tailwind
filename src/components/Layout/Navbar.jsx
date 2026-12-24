import Menu from "../Fragments/Menu";
import Logo from "../Fragments/Logo";
import Theme from "../Fragments/ThemeTheme";

const Navbar = () => {
  return (
    <nav className="flex items-center px-10  py-4 border-b border-slate-400 dark:border-slate-600 justify-between">
      <Logo>DAW</Logo>
      <Menu></Menu> 
      <Theme></Theme>
    </nav>
  );
};

export default Navbar;