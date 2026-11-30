// Всё, что связано с датами и календарём, живёт здесь.

export const WEEK_DAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"]

function pad(value: number) {
    return String(value).padStart(2, "0")
}

export function getDateKey(date: Date) {
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function getStartOfToday(now = new Date()) {
    const start = new Date(now)
    start.setHours(0, 0, 0, 0)
    return start
}

// Воскресенье, 23:59:59.999 текущей недели
export function getEndOfWeek(now = new Date()) {
    const end = getStartOfToday(now)
    const daysUntilSunday = (7 - end.getDay()) % 7

    end.setDate(end.getDate() + daysUntilSunday)
    end.setHours(23, 59, 59, 999)

    return end
}
export function parseDeadline(deadline: string): Date | null {
    if (!deadline) return null

    const date = new Date(deadline)

    return Number.isNaN(date.getTime()) ? null : date
}

export function isDeadlineToday(deadline: string) {
    const date = parseDeadline(deadline)

    return date !== null && getDateKey(date) === getDateKey(new Date())
}

export function isDeadlineThisWeek(deadline: string) {
    const date = parseDeadline(deadline)

    return (
        date !== null &&
        date >= getStartOfToday() &&
        date <= getEndOfWeek()
    )
}

export function isDeadlineOverdue(deadline: string, now = Date.now()) {
    const date = parseDeadline(deadline)

    return date !== null && date.getTime() < now
}

// "30 нояб., 12:00" или "" если срока нет
export function formatDeadline(deadline: string) {
    const date = parseDeadline(deadline)

    if (!date) return ""

    return date.toLocaleString("ru-RU", {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit"
    })
}

export function formatCreatedAt(createdAt: number, now = Date.now()) {
    const minutes = Math.floor((now - createdAt) / 60000)

    if (minutes < 1) return "Создано только что"
    if (minutes < 60) return `Создано ${minutes} мин. назад`

    const hours = Math.floor(minutes / 60)

    if (hours < 24) return `Создано ${hours} ч. назад`

    const days = Math.floor(hours / 24)

    return `Создано ${days} дн. назад`
}

// Календарь (используется в MainDatePicker) 

export function getMonthStart(date: Date) {
    return new Date(date.getFullYear(), date.getMonth(), 1)
}

export function shiftMonth(month: Date, direction: number) {
    return new Date(month.getFullYear(), month.getMonth() + direction, 1)
}

export function formatMonthTitle(month: Date) {
    return month.toLocaleDateString("ru-RU", {
        month: "long",
        year: "numeric"
    })
}

// Пустые ячейки перед 1-м числом (неделя с понедельника) + числа месяца
export function getCalendarDays(month: Date): (number | null)[] {
    const firstDay = new Date(month.getFullYear(), month.getMonth(), 1)
    const lastDay = new Date(month.getFullYear(), month.getMonth() + 1, 0)

    const startOffset = (firstDay.getDay() + 6) % 7

    return [
        ...Array.from({ length: startOffset }, () => null),
        ...Array.from({ length: lastDay.getDate() }, (_, index) => index + 1)
    ]
}


export function formatTimeValue(date: Date) {
    return `${pad(date.getHours())}:${pad(date.getMinutes())}`
}

// Дата + время  Если время некорректно — null.
export function buildDeadline(date: Date, time: string): string | null {
    const [hours, minutes] = time.split(":").map(Number)

    if (!Number.isInteger(hours) || !Number.isInteger(minutes)) return null

    const result = new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate(),
        hours,
        minutes
    )

    return `${getDateKey(result)}T${formatTimeValue(result)}`
}
