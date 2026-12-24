const Menu = () => {
    const li = "text-xl font-semibold text-blue-600 hover:text-blue-800 dark:text-blue-800 dark:hover:text-blue-600 transition-all duration-300 cursor-pointer hover:scale-105";
    return (
        <div>
            <ul className="flex gap-10 items-center justify-between">
                <li className={li}>Home</li>
                <li className={li}>Tech Stack</li>
                <li className={li}>Project</li>
                <li className={li}>Contact</li>
            </ul>
        </div>
    )
}

export default Menu;