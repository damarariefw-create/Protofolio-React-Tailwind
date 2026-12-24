import Menu from "../Fragments/Menu";
import Logo from "../Fragments/Logo";
import Theme from "../Fragments/ThemeTheme";

const Navbar = () => {
  return (
    <nav className="flex items-center px-50  py-5 border-b bg-white/50 dark:bg-gray-800/50 border-slate-400 dark:border-slate-600 justify-between sticky top-0 z-50 backdrop-blur-md">
      <Logo>DAW</Logo>
      <Menu></Menu> 
      <Theme></Theme>
    </nav>
  );
};

export default Navbar; 