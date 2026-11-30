import Logo from "./Logo"
import "./Sidebar.css"
import Navigation from "./Navigation"
import Categories from "./Categories"
import { useUIStore } from "../../store/useUIStore"

function Sidebar() {
    const isOpen = useUIStore((state) => state.isSidebarOpen)

    return (
        <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
            <Logo />
            <Navigation />
            <Categories />
        </aside>
    )
}

export default Sidebar
