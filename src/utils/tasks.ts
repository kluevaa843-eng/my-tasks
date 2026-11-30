import type { Task } from "../types/Task"
import { isDeadlineThisWeek, isDeadlineToday } from "./date"

// Одно правило "входит ли задача в раздел сайдбара".
// Используется и для счётчиков в Navigation, и для фильтрации в Main.
export function isTaskInSection(task: Task, section: string) {
    switch (section) {
        case "Выполненные":
            return task.isCompleted
        case "Сегодня":
            return !task.isCompleted && isDeadlineToday(task.deadline)
        case "До конца недели":
            return !task.isCompleted && isDeadlineThisWeek(task.deadline)
        case "Важные":
            return task.isImportant && !task.isCompleted
        default:
            return true
    }
}
