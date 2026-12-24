const Menu = () => {
    const li = "text-xl font-semibold text-blue-600 hover:text-blue-800 dark:text-blue-800 dark:hover:text-blue-600 transition-all duration-300 cursor-pointer";
    return (
        <div>
            <ul className="flex gap-10 items-center justify-between">
                <li className={li}>Beranda</li>
                <li className={li}>Tech Stack</li>
                <li className={li}>Proyek</li>
                <li className={li}>Kontak</li>
            </ul>
        </div>
    )
}

export default Menu;