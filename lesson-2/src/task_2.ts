// Задача 2. Створити функцію, яка дозволяє знайти або останню цифру числа,
// або останній символ числа.

if (confirm('Почати тестування?')) {
    type symbolEl = number | string
    let result1: number | string

    function searchLastSymbol(item: number | string): symbolEl {
        result1 = item.toString().slice(-1)

        if (typeof item === 'string') {
            return result1
        } else {
            return Number(result1)
        }
    }

    console.log(searchLastSymbol('qwerty'))
    console.log(searchLastSymbol(156))
}
