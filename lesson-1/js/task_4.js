"use strict";
if (confirm('Почати тестування?')) {
    let workDays = ['mon', 'tue', 'wed', 'thu', 'fri', 1, 2, 3, 4, 5];
    let weekendDays = ['sat', 'sun', 6, 7];
    let userDay = prompt('Введіть назву (mon/tue/wed/thu/fri/sat/sun) дня або номер дня (1-7)').toLowerCase();
    let result = '';
    if (!isNaN(parseInt(userDay))) {
        userDay = parseInt(userDay);
    }
    ;
    if (workDays.includes(userDay)) {
        result = 'Цей день робочий';
    }
    else if (weekendDays.includes(userDay)) {
        result = 'Цей вихідний вихідний';
    }
    else {
        result = 'Ви ввели не вірну назву або номер дня';
    }
    document.write(result);
}
