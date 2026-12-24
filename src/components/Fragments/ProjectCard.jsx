import Icon from '../Elements/Icon';

const ProjectCard = (props) => {
  const { title, description, link, image, icon } = props;
  return (
    <a href={link}>
      <div className="w-85 min-h-75 p-4 flex flex-col gap border border-slate-200 dark:border-slate-700 rounded-2xl bg-white dark:bg-slate-700">
        <img
          src={image}
          alt={title}
          className='w-full aspect-video object-cover rounded-xl'
        />
        <h2 className="text-xl font-bold text-slate-600 dark:text-white mt-2">
          {title}
        </h2>
        <p className='text-sm text-slate-500 dark:text-slate-400'>{description}</p>
        <div className='flex items-center mt-3 gap-2'>{icon}</div>
      </div>
    </a>
  );
};

export default ProjectCard;
