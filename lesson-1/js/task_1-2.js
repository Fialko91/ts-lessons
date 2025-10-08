"use strict";
if (confirm('Почати тестування?')) {
    let fieldOne = prompt('Введіть текст');
    let fieldTwoInput = prompt('Введіть текст чи число');
    let fieldTwoNumber = parseInt(fieldTwoInput);
    let fieldTwo = isNaN(fieldTwoNumber) ? fieldTwoInput : fieldTwoNumber;
    let ls = window.localStorage;
    const data = {
        data_1: fieldOne,
        data_2: fieldTwo,
    };
    ls.setItem('data', JSON.stringify(data));
    let ls_data = JSON.parse(ls.getItem('data'));
    const isEven = (numb) => numb % 2 === 0;
    function task_1() {
        if (typeof data.data_2 === 'string')
            document.write(`Довжина рядка ${ls_data.data_2.length}<hr>`);
        else
            document.write(`Число ${ls_data.data_2} є ${isEven(ls_data.data_2) ? 'парне' : 'непарне'} <hr>`);
    }
    task_1();
    function task_2() {
        document.write(`Field 1: ${ls_data.data_1} <br> Field 2: ${ls_data.data_2}`);
    }
    task_2();
}
