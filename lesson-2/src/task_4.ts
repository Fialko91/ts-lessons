// Задача 4. Випадковим чином генерується масив номерів робочих днів,
// або назв вихідних, або назв святкових днів.
// Підрахувати чого було більше: святкових чи вихідних.

if (confirm('Почати тестування?')) {
    type WorkDay = number;
    type Weekend = "Субота" | "Неділя";
    type Holiday = "Різдво" | "Новий рік" | "Пасха" | "День Народження";

    let weekendsCount: number = 0;
    let holidaysCount: number = 0;

    function randomDay(): WorkDay | Weekend | Holiday {
        let randomDay = Math.floor(Math.random() * 3);

        switch (randomDay) {
            case 0:
                return Math.floor(Math.random() * 5) + 1;
            case 1:
                return Math.random() > 0.5 ? "Субота" : "Неділя";
            case 2:
                const holidays: Holiday[] = ["Новий рік", "Різдво", "День Народження", "Пасха"];
                return holidays[Math.floor(Math.random() * holidays.length)];
            default: return 1;
        }
    }

    const daysArr = Array.from({ length: 20 }, randomDay);

    console.log("Згенерований масив:", daysArr);

    document.write(
        `<div>
            Згенерований масив: 
            <p>${daysArr}</p>
        </div>`
    )

    for (let day of daysArr) {
        if (day === "Субота" || day === "Неділя") {
            weekendsCount++;
        } else if (typeof day === "string") {
            holidaysCount++;
        }
    }

    if (holidaysCount > weekendsCount) {
        document.write(`Святкових днів (${holidaysCount}) і їх більше, ніж вихідних (${weekendsCount}).`);
    } else if (weekendsCount > holidaysCount) {
        document.write(`Вихідних днів (${weekendsCount}) і їх більше, ніж святкових днів (${holidaysCount}).`);
    } else {
        document.write(`Святкових і вихідних днів порівну (${holidaysCount}).`);
}
}
