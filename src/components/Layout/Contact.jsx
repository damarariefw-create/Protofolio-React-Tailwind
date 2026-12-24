const Contact = () => {
  return (
    <section
      id="contact"
      className="flex flex-col gap-10 px-80 py-20 border-b border-slate-400 dark:border-slate-600 scroll-mt-22 justify-center items-center">
      <div
        className="flex flex-col gap-1 items-center
      ">
        <h1 className="text-4xl font-bold text-stone-700 dark:text-stone-100">
          Contact
        </h1>
        <p className="text-gray-500">Mari Terhubung</p>
      </div>

      <div className="flex gap-3">
        <a href="https://wa.me/62882005255888" target="_blank" className="block hover:scale-110 transition-all duration-300">
          <div className="flex justify-start p-3 w-20 h-20 rounded-3xl border border-slate-200 dark:border-slate-900 bg-white dark:bg-slate-700">
            <img
              src="/images/contact/whatsapp.png"
              alt="WhatsApp"
              className="w-14 h-14"
            />
          </div>
        </a>
        <a href="mailto:damarariefwtjksn@gmail.com" target='_blank' className="hover:scale-110 transition-all duration-300">
          <div className="flex justify-start p-3 w-20 h-20 rounded-3xl border border-slate-200 dark:border-slate-900 bg-white dark:bg-slate-700">
            <img
              src="/images/contact/email.png"
              alt="Email"
              className="w-14 h-14"
            />
          </div>
        </a>
        <a href="https://github.com/damarariefw-create" target='blank' className="block hover:scale-110 transition-all duration-300">
          <div className="flex justify-start p-3 w-20 h-20 rounded-3xl border border-slate-200 dark:border-slate-900 bg-white dark:bg-slate-700">
            <img
              src="/images/contact/github.png"
              alt="GitHub"
              className="w-14 h-14"
            />
          </div>
        </a>
        <a href="https://www.linkedin.com/in/damar-ariefw-0b7137436" target='blank' className="block hover:scale-110 transition-all duration-300">
          <div className="flex justify-start p-3 w-20 h-20 rounded-3xl border border-slate-200 dark:border-slate-900 bg-white dark:bg-slate-700">
            <img
              src="/images/contact/linkedin.png"
              alt="LinkedIn"
              className="w-14 h-14"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Contact;
