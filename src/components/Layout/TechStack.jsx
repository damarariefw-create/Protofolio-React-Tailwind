import TechStackCard from "../Fragments/TechStackCard";

const TechStack = () => {
  return (
    <section id="techstack" className="flex flex-col gap-6 md:gap-8 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 xl:px-24 py-10 md:py-14 border-b border-slate-400 dark:border-slate-600 scroll-mt-24">
      <div className="flex flex-col gap-1 items-center">
        <h1 className="text-4xl font-bold text-stone-700 dark:text-stone-100">Tech Stack</h1>
        <p className="text-gray-500">Berikut adalah teknologi yang saya gunakan</p>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 md:gap-5 justify-start">
        <TechStackCard name="React" image="/images/tech/react.png" />
        <TechStackCard name="Tailwind" image="/images/tech/tailwind.png" />
        <TechStackCard name="Node.JS" image="/images/tech/node.js.png" />
        <TechStackCard name="MongoDB" image="/images/tech/mongodb.png" />
        <TechStackCard name="Git" image="/images/tech/git.png" />
        <TechStackCard name="GitHub" image="/images/tech/github.png" />
        <TechStackCard name="Vercel" image="/images/tech/vercel.png" />
        <TechStackCard name="SupaBase" image="/images/tech/supabase.png" />
      </div>
    </section>
  )
}

export default TechStack;