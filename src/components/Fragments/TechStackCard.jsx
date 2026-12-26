const TechStackCard = (props) => {
  const { name, image } = props;
  return (
    <div className="w-full aspect-square flex flex-col items-center justify-center gap-2 border border-slate-200 dark:border-slate-700 rounded-2xl bg-white dark:bg-slate-800">
      <h1 className="font-semibold text-slate-600 dark:text-white">{name}</h1>
      <img
        src={image}
        alt={name}
        className="w-14 h-14 md:w-24 md:h-24l object-contain"
      />
    </div>
  );
};
export default TechStackCard;
