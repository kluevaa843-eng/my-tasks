import { useState } from "react"
import {
    ChevronLeft,
    ChevronRight,
    Clock,
    X
} from "lucide-react"
import {
    WEEK_DAYS,
    buildDeadline,
    formatMonthTitle,
    formatTimeValue,
    getCalendarDays,
    getDateKey,
    getMonthStart,
    parseDeadline,
    shiftMonth
} from "../../../utils/date"
import "./AddTask.css"

type MainDatePickerProps = {
    deadline: string
    onChange: (value: string) => void
    onClose: () => void
}

function MainDatePicker({
    deadline,
    onChange,
    onClose
}: MainDatePickerProps) {
    const deadlineDate = parseDeadline(deadline)
    const initialDate = deadlineDate ?? new Date()

    const [selectedDate, setSelectedDate] = useState<Date | null>(deadlineDate)
    const [currentMonth, setCurrentMonth] = useState(getMonthStart(initialDate))
    const [selectedTime, setSelectedTime] = useState(
        deadlineDate ? formatTimeValue(deadlineDate) : "12:00"
    )

    const today = new Date()
    const calendarDays = getCalendarDays(currentMonth)

    function selectToday() {
        const currentDate = new Date()

        setSelectedDate(currentDate)
        setCurrentMonth(getMonthStart(currentDate))
    }

    function handleConfirm() {
        if (!selectedDate) return

        const result = buildDeadline(selectedDate, selectedTime)

        // Если время стёрли или оно некорректно — ничего не сохраняем
        if (!result) return

        onChange(result)
        onClose()
    }

    return (
        <div className="date-picker">
            <div className="date-picker-header">
                <div>
                    <span className="date-picker-caption">ВЫБЕРИ ДАТУ</span>
                    <h3>Срок выполнения</h3>
                </div>

                <button
                    type="button"
                    className="date-picker-close"
                    onClick={onClose}
                    aria-label="Закрыть календарь"
                >
                    <X size={17} />
                </button>
            </div>

            <div className="calendar-month">
                <strong>{formatMonthTitle(currentMonth)}</strong>

                <div className="calendar-navigation">
                    <button
                        type="button"
                        onClick={() =>
                            setCurrentMonth(shiftMonth(currentMonth, -1))
                        }
                        aria-label="Предыдущий месяц"
                    >
                        <ChevronLeft size={17} />
                    </button>

                    <button
                        type="button"
                        onClick={() =>
                            setCurrentMonth(shiftMonth(currentMonth, 1))
                        }
                        aria-label="Следующий месяц"
                    >
                        <ChevronRight size={17} />
                    </button>
                </div>
            </div>

            <div className="date-picker-body">
                <div className="date-picker-calendar">
                    <div className="calendar-grid">
                        {WEEK_DAYS.map((day) => (
                            <span className="calendar-weekday" key={day}>
                                {day}
                            </span>
                        ))}

                        {calendarDays.map((day, index) => {
                            if (day === null) {
                                return (
                                    <span
                                        className="calendar-empty"
                                        key={`empty-${index}`}
                                    />
                                )
                            }

                            const date = new Date(
                                currentMonth.getFullYear(),
                                currentMonth.getMonth(),
                                day
                            )

                            const isSelected =
                                selectedDate !== null &&
                                getDateKey(selectedDate) === getDateKey(date)

                            const isToday =
                                getDateKey(today) === getDateKey(date)

                            return (
                                <button
                                    type="button"
                                    key={day}
                                    className={[
                                        "calendar-day",
                                        isSelected ? "selected" : "",
                                        isToday ? "today" : ""
                                    ].join(" ")}
                                    onClick={() => setSelectedDate(date)}
                                >
                                    {day}
                                </button>
                            )
                        })}
                    </div>
                </div>

                <div className="calendar-time">
                    <div className="calendar-time-label">
                        <Clock size={15} />
                        <span>Время выполнения</span>
                    </div>

                    <input
                        type="time"
                        value={selectedTime}
                        onChange={(event) =>
                            setSelectedTime(event.target.value)
                        }
                    />
                </div>
            </div>

            <div className="date-picker-actions">
                <button
                    type="button"
                    className="calendar-today"
                    onClick={selectToday}
                >
                    Сегодня
                </button>

                <button
                    type="button"
                    className="calendar-clear"
                    onClick={() => {
                        onChange("")
                        onClose()
                    }}
                >
                    Очистить
                </button>

                <button
                    type="button"
                    className="calendar-confirm"
                    disabled={!selectedDate || !selectedTime}
                    onClick={handleConfirm}
                >
                    Готово
                </button>
            </div>
        </div>
    )
}

export default MainDatePicker
