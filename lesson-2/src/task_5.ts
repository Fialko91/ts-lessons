// Задача 5. Дано набір налаштувань (ключ-значення(enabled/disabled)).
// Вивести ті, які є увімкненими

if (confirm('Почати тестування?')) {
    type SettingStatus = "enabled" | "disabled";
    type Settings = {[key: string]: SettingStatus; }

    const techStatus: Settings = {
        "HTML": "enabled",
        "CSS": "disabled",
        "JavaScript": "enabled",
        "TypeScript": "enabled",
        "React": "disabled",
        "NodeJS": "enabled",
        "Python": "disabled",
        "Angular": "enabled",
    }

    function findEnable(obj: Settings) {
        let searchResult:string[] = []

        for (const key in obj) {
            if (obj[key] === "enabled") {
                searchResult.push(key);
            }
        }
        return searchResult
    }

    document.write(`${findEnable(techStatus)}`)
}

