// Задача 1. Вводиться перший номер  місяця якоїсь пори року (3,6,9,12).
// Визначити пору року. Передбачити перевірку і генерувати помилку якщо некоректний місяць (1-12) і генерувати помилку
// якщо це не перший місяць пори року. Використати never.

if (confirm('Почати тестування?')) {
    const enterMonth = parseInt(prompt("Введіть номер місяця (1–12):")!);
    type Month = 3 | 6 | 9 | 12;

    function throwError(message: string): never {
        throw new Error(message);

    }

    function timeOfYear(month: number): string {
        if (month < 1 || month > 12) {
            throwError("Некоректний номер місяця! Введіть число від 1 до 12.");
        }
        switch (month as Month) {
            case 3:
                return "Зараз весна";
            case 6:
                return "Зараз літо";
            case 9:
                return "Зараз осінь";
            case 12:
                return "Зараз зима";
            default:
                throwError("Це не перший місяць пори року! Використовуйте 3, 6, 9 або 12.");
        }
    }

    const result = timeOfYear(enterMonth);
    document.write(result);
}
