const Button = (props) => {
  const { children } = props;

  return (
    <button className="px-3 py-2 bg-blue-600  hover:bg-blue-700 dark:bg-indigo-800 dark:hover:bg-indigo-600 rounded-lg text-indigo-950 dark:text-stone-100 font-semibold active:scale-95 transition-all">
      {children}
    </button>
  );
};

export default Button;
