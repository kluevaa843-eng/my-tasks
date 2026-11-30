import { useEffect, useState } from "react"
import AddTask from "./AddTask/AddTask"
import "./Main.css"
import TaskFilters from "./TaskFilters/TaskFilters"
import type { TaskFilter } from "./TaskFilters/TaskFilters"
import TaskList from "./TaskList/TaskList"
import { useTaskStore } from "../../store/useTaskStore"
import { useUIStore } from "../../store/useUIStore"
import { isTaskInSection } from "../../utils/tasks"

function Main() {
    const tasks = useTaskStore((state) => state.tasks)

    const activeSection = useUIStore((state) => state.activeSection)
    const activeCategoryId = useUIStore((state) => state.activeCategoryId)
    const sortOrder = useUIStore((state) => state.sortOrder)
    const searchQuery = useUIStore((state) => state.searchQuery)

    const [activeFilter, setActiveFilter] = useState<TaskFilter>("all")

    // При смене раздела или категории возвращаем дополнительный фильтр на "Все"
    useEffect(() => {
        setActiveFilter("all")
    }, [activeSection, activeCategoryId])

    const sortedTasks = [...tasks]

    if (sortOrder === "oldest") {
        sortedTasks.sort((a, b) => a.createdAt - b.createdAt)
    }

    if (sortOrder === "newest") {
        sortedTasks.sort((a, b) => b.createdAt - a.createdAt)
    }

    const normalizedQuery = searchQuery.trim().toLowerCase()

    const filteredTasks = sortedTasks.filter((task) => {
        // Фильтр дополнительной панели
        if (activeFilter === "active" && task.isCompleted) return false
        if (activeFilter === "completed" && !task.isCompleted) return false

        // Фильтр по выбранной категории
        if (
            activeCategoryId !== null &&
            task.category?.id !== activeCategoryId
        ) {
            return false
        }

        // Фильтр сайдбара
        if (!isTaskInSection(task, activeSection)) return false

        // Поиск по названию задачи
        return task.title.toLowerCase().includes(normalizedQuery)
    })

    return (
        <main className="main">
            <AddTask />

            <TaskFilters
                tasks={tasks}
                activeFilter={activeFilter}
                onFilterChange={setActiveFilter}
            />

            <TaskList
                tasks={filteredTasks}
                canReorder={
                    sortOrder === "manual" &&
                    activeSection === "Все задачи" &&
                    activeCategoryId === null &&
                    activeFilter === "all" &&
                    normalizedQuery === ""
                }
            />
        </main>
    )
}

export default Main
