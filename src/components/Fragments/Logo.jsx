const Logo = (props) => {
  const { children } = props;
  return (
    <div>
      <h1 className="text-5xl font-extrabold text-blue-600 dark:text-blue-800">
        {children}
      </h1>
    </div>
  );
};

export default Logo;
