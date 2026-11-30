import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { SortOrder, Task } from "../types/Task"

type UIState = {
    activeSection: string
    activeCategoryId: number | null
    isDarkTheme: boolean
    isSidebarOpen: boolean
    sortOrder: SortOrder
    searchQuery: string
    selectedTaskId: string | null

    toggleTheme: () => void
    toggleSidebar: () => void
    closeSidebar: () => void
    setActiveSection: (section: string) => void
    selectCategory: (id: number) => void
    setSortOrder: (order: SortOrder) => void
    setSearchQuery: (value: string) => void
    selectTask: (task: Task) => void

    // вызываются из useTaskStore, когда задачу / категорию удалили или переименовали
    resetCategoryIfActive: (id: number) => void
    clearSelectionIfSelected: (taskId: string) => void
    syncSearchWithTask: (taskId: string, title: string) => void
}

export const useUIStore = create<UIState>()(
    persist(
        (set) => ({
            activeSection: "Все задачи",
            activeCategoryId: null,
            isDarkTheme: false,
            isSidebarOpen: false,
            sortOrder: "manual",
            searchQuery: "",
            selectedTaskId: null,

            toggleTheme: () =>
                set((state) => ({ isDarkTheme: !state.isDarkTheme })),

            toggleSidebar: () =>
                set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),

            closeSidebar: () => set({ isSidebarOpen: false }),

            setActiveSection: (section) =>
                set({ activeSection: section, activeCategoryId: null }),

            selectCategory: (id) =>
                set({
                    activeCategoryId: id,
                    activeSection: "Все задачи",
                    searchQuery: "",
                    selectedTaskId: null
                }),

            setSortOrder: (order) => set({ sortOrder: order }),

            setSearchQuery: (value) =>
                set({ searchQuery: value, selectedTaskId: null }),

            selectTask: (task) =>
                set({ searchQuery: task.title, selectedTaskId: task.id }),

            resetCategoryIfActive: (id) =>
                set((state) =>
                    state.activeCategoryId === id ? { activeCategoryId: null } : state
                ),

            clearSelectionIfSelected: (taskId) =>
                set((state) =>
                    state.selectedTaskId === taskId
                        ? { selectedTaskId: null, searchQuery: "" }
                        : state
                ),

            syncSearchWithTask: (taskId, title) =>
                set((state) =>
                    state.selectedTaskId === taskId ? { searchQuery: title } : state
                )
        }),
        {
            name: "my-tasks-ui",
            // из интерфейса сохраняем только тему
            partialize: (state) => ({ isDarkTheme: state.isDarkTheme })
        }
    )
)
