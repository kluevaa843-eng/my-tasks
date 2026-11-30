import {
    Inbox,
    CircleCheck,
    Clock,
    CalendarDays,
    Star
} from "lucide-react"
import NavigationItem from "./NavigationItem"
import { useTaskStore } from "../../store/useTaskStore"
import { useUIStore } from "../../store/useUIStore"
import { isTaskInSection } from "../../utils/tasks"

const sections = [
    { label: "Все задачи", icon: Inbox },
    { label: "Выполненные", icon: CircleCheck },
    { label: "Сегодня", icon: Clock },
    { label: "До конца недели", icon: CalendarDays },
    { label: "Важные", icon: Star }
]

function Navigation() {
    const tasks = useTaskStore((state) => state.tasks)
    const activeSection = useUIStore((state) => state.activeSection)
    const setActiveSection = useUIStore((state) => state.setActiveSection)

    return (
        <nav>
            <ul>
                {sections.map((section) => (
                    <NavigationItem
                        key={section.label}
                        icon={section.icon}
                        label={section.label}
                        active={activeSection === section.label}
                        onClick={() => setActiveSection(section.label)}
                        count={
                            tasks.filter((task) =>
                                isTaskInSection(task, section.label)
                            ).length
                        }
                    />
                ))}
            </ul>
        </nav>
    )
}

export default Navigation
