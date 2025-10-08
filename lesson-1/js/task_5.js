"use strict";
if (confirm('Почати тестування?')) {
    const count = 10;
    let numRes = [];
    let numStr = [];
    for (let i = 0; i < count; i++) {
        let random = Math.floor(Math.random() * count);
        if (random % 2 === 0)
            numRes.push(random);
        else
            numStr.push('ok');
    }
    document.write(`
    <div>Числа були ${numRes} їх було ${numRes.length} і останне є ${numRes.pop()}</div>
    <div>Рядків було ${numStr.length}</div>
`);
}
