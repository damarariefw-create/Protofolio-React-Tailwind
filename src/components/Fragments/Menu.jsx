const Menu = ({ mobile = false, onItemClick }) => {
  const items = [
    { label: "Home", href: "#home" },
    { label: "Tech Stack", href: "#techstack" },
    { label: "Project", href: "#project" },
    { label: "Contact", href: "#contact" },
  ];

  if (mobile) {
    return (
      <ul className="flex flex-col py-2">
        {items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              onClick={onItemClick}
              className="text-center block px-6 py-3 text-base font-bold text-blue-600 hover:bg-blue-50 hover:text-blue-800 dark:text-blue-800 dark:hover:bg-slate-800 dark:hover:text-blue-300 transition-colors"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="flex items-center gap-3 md:gap-5 lg:gap-10">
      {items.map((item) => (
        <li key={item.href}>
          <a
            href={item.href}
            className="text-sm md:text-base lg:text-xl font-semibold text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 transition-all duration-300 hover:scale-105"
          >
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
};

export default Menu;