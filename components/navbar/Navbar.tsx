import { ModeToggle } from "./ButtonToggleTheme"
function Navbar() {
    return (
        <nav className="flex items-center justify-end p-4">
            <ModeToggle />
        </nav>
    )
}

export default Navbar