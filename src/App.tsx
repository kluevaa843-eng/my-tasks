import "./App.css"
import Header from "./components/Header/Header"
import Main from "./components/Main/Main"
import Sidebar from "./components/Sidebar/Sidebar"
import { useUIStore } from "./store/useUIStore"

function App() {
    const isDarkTheme = useUIStore((state) => state.isDarkTheme)
    const isSidebarOpen = useUIStore((state) => state.isSidebarOpen)
    const closeSidebar = useUIStore((state) => state.closeSidebar)

    return (
        <div className={`app-layout ${isDarkTheme ? "dark-theme" : ""}`}>
            {isSidebarOpen && (
                <button
                    className="sidebar-overlay"
                    aria-label="Закрыть меню"
                    onClick={closeSidebar}
                />
            )}

            <Sidebar />

            <div className="main-content">
                <Header />
                <Main />
            </div>
        </div>
    )
}

export default App
