const Menu = () => {
    return (
        <div>
            <ul className="flex gap-7 items-center justify-between">
                <li className="text-xl font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-800 dark:hover:text-blue-600 transition-all duration-300 cursor-pointer">Beranda</li>
                <li className="text-xl font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-800 dark:hover:text-blue-600 transition-all duration-300 cursor-pointer">Tech Stack</li>
                <li className="text-xl font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-800 dark:hover:text-blue-600 transition-all duration-300 cursor-pointer">Proyek</li>
                <li className="text-xl font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-800 dark:hover:text-blue-600 transition-all duration-300 cursor-pointer">Kontak</li>

            </ul>
        </div>
    )
}

export default Menu;