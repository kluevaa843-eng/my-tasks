import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Category, Task, TaskUpdates } from "../types/Task"
import { useUIStore } from "./useUIStore"

const STORAGE_KEY = "my-tasks-storage"

// Один раз переносим старые данные ("tasks" и "categories") в новый ключ,
// чтобы после перехода на Zustand ничего не потерялось.
function migrateLegacyStorage() {
    try {
        if (localStorage.getItem(STORAGE_KEY)) return

        const tasks = JSON.parse(localStorage.getItem("tasks") ?? "[]")
        const categories = JSON.parse(localStorage.getItem("categories") ?? "[]")

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({ state: { tasks, categories }, version: 0 })
        )
    } catch {
        // повреждённые данные просто игнорируем
    }
}

migrateLegacyStorage()

type TaskState = {
    tasks: Task[]
    categories: Category[]

    addTask: (task: Task) => void
    toggleComplete: (id: string) => void
    toggleImportant: (id: string) => void
    deleteTask: (id: string) => void
    editTask: (id: string, updates: TaskUpdates) => void
    moveTask: (id: string, direction: "up" | "down") => void

    addCategory: (category: Category) => void
    deleteCategory: (id: number) => void
}

export const useTaskStore = create<TaskState>()(
    persist(
        (set) => ({
            tasks: [],
            categories: [],

            addTask: (task) =>
                set((state) => ({ tasks: [...state.tasks, task] })),

            toggleComplete: (id) =>
                set((state) => ({
                    tasks: state.tasks.map((task) =>
                        task.id === id
                            ? { ...task, isCompleted: !task.isCompleted }
                            : task
                    )
                })),

            toggleImportant: (id) =>
                set((state) => ({
                    tasks: state.tasks.map((task) =>
                        task.id === id
                            ? { ...task, isImportant: !task.isImportant }
                            : task
                    )
                })),

            deleteTask: (id) => {
                set((state) => ({
                    tasks: state.tasks.filter((task) => task.id !== id)
                }))

                useUIStore.getState().clearSelectionIfSelected(id)
            },

            editTask: (id, updates) => {
                set((state) => ({
                    tasks: state.tasks.map((task) =>
                        task.id === id ? { ...task, ...updates } : task
                    )
                }))

                useUIStore.getState().syncSearchWithTask(id, updates.title)
            },

            moveTask: (id, direction) =>
                set((state) => {
                    const currentIndex = state.tasks.findIndex(
                        (task) => task.id === id
                    )

                    const newIndex =
                        direction === "up" ? currentIndex - 1 : currentIndex + 1

                    if (
                        currentIndex === -1 ||
                        newIndex < 0 ||
                        newIndex >= state.tasks.length
                    ) {
                        return state
                    }

                    const updatedTasks = [...state.tasks]
                    const [movedTask] = updatedTasks.splice(currentIndex, 1)

                    updatedTasks.splice(newIndex, 0, movedTask)

                    return { tasks: updatedTasks }
                }),

            addCategory: (category) =>
                set((state) => ({
                    categories: [...state.categories, category]
                })),

            deleteCategory: (id) => {
                set((state) => ({
                    categories: state.categories.filter(
                        (category) => category.id !== id
                    ),
                    tasks: state.tasks.map((task) =>
                        task.category?.id === id
                            ? { ...task, category: null }
                            : task
                    )
                }))

                useUIStore.getState().resetCategoryIfActive(id)
            }
        }),
        {
            name: STORAGE_KEY,
            // сохраняем только данные, без функций
            partialize: (state) => ({
                tasks: state.tasks,
                categories: state.categories
            })
        }
    )
)
