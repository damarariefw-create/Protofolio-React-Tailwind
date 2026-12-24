const Button = (props) => {
  const { children, className = 'bg-blue-600' } = props;
  return (
    <button
      className={`w-fit px-3 py-3 bg-blue-600  hover:bg-blue-800 dark:bg-blue-800 dark:hover:bg-blue-600 rounded-lg text-stone-100 dark:text-stone-100 font-semibold active:scale-95 transition-all ${className}`}>
      {children}
    </button>
  );
};

export default Button;
