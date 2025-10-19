// Задача 3. Вводиться номер місяця або назва місяця. Створити функцію,
// яка повинна повертати номер пори року (1-4) якщо передаємо число,
// або назву пори року, якщо було введено назву місяця. Використати Перевизначення функцій.

if (confirm('Почати тестування?')) {
    type MonthName =
        | "січень" | "лютий" | "березень"
        | "квітень" | "травень" | "червень"
        | "липень" | "серпень" | "вересень"
        | "жовтень" | "листопад" | "грудень";

    type SeasonName = "Зима" | "Весна" | "Літо" | "Осінь";

    function getSeason(value: number): number;
    function getSeason(value: MonthName): SeasonName;

    function getSeason(value: number | MonthName): number | SeasonName | MonthName {
        if (typeof value === "number") {

            if (value < 1 || value > 12) {
                throw new Error("Некоректний номер місяця. Введіть число від 1 до 12.");
            }

            if ([12, 1, 2].includes(value))
                return 1; // Зима
            if ([3, 4, 5].includes(value))
                return 2; // Весна
            if ([6, 7, 8].includes(value))
                return 3; // Літо
            return 4; // Осінь
        } else {
            const month = value.toLowerCase();
            switch (month) {
                case "грудень":
                case "січень":
                case "лютий":
                    return "Зима";
                case "березень":
                case "квітень":
                case "травень":
                    return "Весна";
                case "червень":
                case "липень":
                case "серпень":
                    return "Літо";
                case "вересень":
                case "жовтень":
                case "листопад":
                    return "Осінь";
                default:
                    throw new Error("Невідома назва місяця!");
            }
        }
    }

    const userInput = prompt("Введіть номер або назву місяця:");

    if (!userInput) {
        alert("Ви нічого не ввели!");
    } else if (!isNaN(Number(userInput))) {
        const monthNumber = Number(userInput);
        const seasonNumber = getSeason(monthNumber);
        alert(`Номер пори року: ${seasonNumber}`);
    } else {
        const monthName = userInput.toLowerCase() as MonthName;
        const seasonName = getSeason(monthName);
        alert(`Пора року: ${seasonName}`);
    }
}
