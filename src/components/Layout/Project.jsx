import ProjectCard from '../Fragments/ProjectCard';
import Icon from '../Elements/Icon';

const Project = () => {
  return (
    <section
      id="project"
      className="flex flex-col gap-10 px-80 py-20 border-b border-slate-400 dark:border-slate-600 scroll-mt-22">
      <div className="flex flex-col">
        <h1 className="text-4xl font-bold text-stone-700 dark:text-stone-100">
          Project
        </h1>
        <p className="text-gray-500">
          Berikut adalah project yang pernah saya kerjakan
        </p>
      </div>
      <div>
        <ProjectCard
          title="Portofolio"
          image="/images/thumbnail/portofolio.png"
          description="My Portofolio"
          icon={
            <Icon
              name="React"
              image="/images/tech/react.png"
            />
          }></ProjectCard>
      </div>
    </section>
  );
};

export default Project;
