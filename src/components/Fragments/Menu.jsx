const Menu = () => {
    const li = "text-xl font-semibold text-blue-600 hover:text-blue-800 dark:text-blue-800 dark:hover:text-blue-600 transition-all duration-300 cursor-pointer hover:scale-105";
    return (
        <div>
            <ul className="flex gap-10 items-center justify-between">
                <li className={li}><a href="#home">Home</a></li>
                <li className={li}><a href="#techstack">Tech Stack</a></li>
                <li className={li}><a href="#project">Project</a></li>
                <li className={li}><a href="#contact">Contact</a></li>
            </ul>
        </div>
    )
}

export default Menu;