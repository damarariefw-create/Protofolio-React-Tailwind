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
      className="flex flex-col gap-6 md:gap-8 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 xl:px-24 py-10 md:py-14 border-b border-slate-400 dark:border-slate-600 scroll-mt-24">
      <div className="flex flex-col gap-1 items-center">
        <h1 className="text-4xl font-bold text-stone-700 dark:text-stone-100">
          Project
        </h1>
        <p className="text-gray-500">
          Berikut adalah project yang pernah saya kerjakan
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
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
