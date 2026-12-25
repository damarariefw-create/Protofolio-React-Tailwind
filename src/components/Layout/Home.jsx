import Button from '../Elements/Button';
import dawImage from '../../assets/images/daw.jpeg';

const Home = () => {
  return (
    <section
      id="home"
      className="flex justify-between px-80 py-60 items-center border-b border-slate-400 dark:border-slate-600">
      <div className="flex flex-col gap-1 flex-1">
        <p className="text-2xl font-semibold text-blue-700 dark:text-blue-800">
          Selamat Datang, Saya
        </p>
        <h1 className="font-extrabold text-stone-700 dark:text-stone-100 text-5xl">
          Damar Arief W
        </h1>
        <p className="font-medium text-gray-500">
          Fullstack MERN Engineer yang fokus membangun aplikasi web yang rapi,
          cepat, dan mudah digunakan.
        </p>
        <a href="#project" className='block w-fit'><Button className="mt-5 hover:scale-110 transition-all duration-300">Lihat Project Saya</Button></a>
      </div>
      <div className="flex-1 flex justify-end">
        <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-blue-800/50 hover:scale-110 transition-all duration-300">
          <img
            src={dawImage}
            alt="Damar Arief W"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Home;
