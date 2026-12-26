import Button from '../Elements/Button';
import dawImage from '../../assets/images/daw.jpeg';

const Home = () => {
  return (
    <section
      id="home"
      className="flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-0 py-16 md:py-24 lg:py-40 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 xl:px-24  border-b border-slate-400 dark:border-slate-600 scroll-mt-30 md:scroll-mt-40">
      <div className="flex flex-col gap-1 flex-1 items-center lg:items-start text-center lg:text-left">
        <p className="text-lg md:text-2xl font-semibold text-blue-700 dark:text-blue-800">
          Selamat Datang, Saya
        </p>
        <h1 className="font-extrabold text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-stone-700 dark:text-stone-100">
          Damar Arief W
        </h1>
        <p className="font-medium text-gray-500">
          Fullstack MERN Engineer yang fokus membangun aplikasi web yang rapi,
          cepat, dan mudah digunakan.
        </p>
        <a href="#project" className='block w-fit'><Button className="mt-5 hover:scale-110 transition-all duration-300">Lihat Project Saya</Button></a>
      </div>
      <div className="flex-1 flex justify-end">
        <div className="w-56 h-56 sm:w-64 sm:h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-blue-800/50 hover:scale-110 transition-all duration-300">
          <img
            src={dawImage}
            alt="Damar Arief W"
            className="w-56 h-56 sm:w-64 sm:h-64 lg:w-80 lg:h-80 object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Home;
