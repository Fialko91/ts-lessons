if (confirm('Почати тестування?')) {
    const USD = 44
    const EUR = 48

    const userCurrency = prompt('Виберіть валюту для конвертації (usd/eur/grn)')!.toLowerCase();
    const userAmount = parseInt(prompt('Введіть суму')!);

    const resultArr: any[] = []

    switch (userCurrency) {
        case 'usd':
            resultArr.push(
                { currency: "usd", rate: userAmount },
                { currency: "grn", rate: userAmount * USD },
                { currency: "eur", rate: ((userAmount * USD) / EUR).toFixed(2) }
            )
            break;
        case 'eur':
            resultArr.push(
                { currency: "eur", rate: userAmount },
                { currency: "grn", rate: userAmount * EUR },
                { currency: "usd", rate: ((userAmount * EUR) / USD).toFixed(2) }
            )
            break;
        case "grn":
            resultArr.push(
                { currency: "grn", rate: userAmount },
                { currency: "eur", rate: (userAmount / EUR).toFixed(2) },
                { currency: "usd", rate: (userAmount / USD).toFixed(2) }
            );
            break;
    }

    document.write(`
    ${resultArr.map((currency) => {
            return `<div> ${currency.currency.toUpperCase()} - ${currency.rate} </div>`;
        }
    )}`);
}

