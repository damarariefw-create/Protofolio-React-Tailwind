import ProjectCard from '../Fragments/ProjectCard';
import Icon from '../Elements/Icon';

const projects = [
  {
    title: 'Portofolio',
    image: '/images/thumbnail/portofolio.png',
    description: 'My Portofolio',
    link: '#',
    icon: [
      <Icon
        name="React"
        image="/images/tech/react.png"
      />,
      <Icon
        name="Tailwind CSS"
        image="/images/tech/tailwind.png"
      />,
      <Icon
        name="TypeScript"
        image="/images/tech/github.png"
      />,
    ],
  },
  {
    title: 'Portofolio',
    image: '/images/thumbnail/portofolio.png',
    description: 'My Portofolio',
    link: '#',
    icon: [
      <Icon
        name="React"
        image="/images/tech/react.png"
      />,
      <Icon
        name="Tailwind CSS"
        image="/images/tech/tailwind.png"
      />,
      <Icon
        name="TypeScript"
        image="/images/tech/github.png"
      />,
    ],
  },
  {
    title: 'Portofolio',
    image: '/images/thumbnail/portofolio.png',
    description: 'My Portofolio',
    link: '#',
    icon: [
      <Icon
        name="React"
        image="/images/tech/react.png"
      />,
      <Icon
        name="Tailwind CSS"
        image="/images/tech/tailwind.png"
      />,
      <Icon
        name="TypeScript"
        image="/images/tech/github.png"
      />,
    ],
  },
  {
    title: 'Portofolio',
    image: '/images/thumbnail/portofolio.png',
    description: 'My Portofolio',
    link: '#',
    icon: [
      <Icon
        name="React"
        image="/images/tech/react.png"
      />,
      <Icon
        name="Tailwind CSS"
        image="/images/tech/tailwind.png"
      />,
      <Icon
        name="TypeScript"
        image="/images/tech/github.png"
      />,
    ],
  },
];

const Project = () => {
  return (
    <section
      id="project"
      className="flex flex-col gap-10 px-80 py-20 justify-center items-center border-b border-slate-400 dark:border-slate-600 scroll-mt-22">
      <div className="flex flex-col gap-1 items-center">
        <h1 className="text-4xl font-bold text-stone-700 dark:text-stone-100">
          Project
        </h1>
        <p className="text-gray-500">
          Berikut adalah project yang pernah saya kerjakan
        </p>
      </div>

      <div className="grid grid-cols-3 gap-15">
        {projects.map((p, i) => (
          <ProjectCard
            key={i}
            {...p}
          />
        ))}
      </div>
    </section>
  );
};

export default Project;
