if (confirm('Почати тестування?')) {
    let productName_1 = prompt('Product Name 1')!;
    let productPrice_1 = parseInt(prompt('Product price 1')!);
    let productQuantity_1 = parseInt(prompt('Product quantity 1')!);

    let productName_2 = prompt('Product Name 2')!;
    let productPrice_2 = parseInt(prompt('Product price 2')!);
    let productQuantity_2 = parseInt(prompt('Product quantity 2')!);

    let productOneTotalAmount = totalAmount(productPrice_1, productQuantity_1);
    let productTwoTotalAmount = totalAmount(productPrice_2, productQuantity_2);

    let totalAllProductPrice = totalAllPrice(productOneTotalAmount, productTwoTotalAmount);

    function totalAmount(price: number, amount: number) {
        return price * amount
    }

    function totalAllPrice(product_1: number, product_2: number) {
        return product_1 + product_2;
    }

    function renderProduct() {
        document.write(
            `Check <br> 
        1. ${productName_1} (${productQuantity_1} pcs.) - ${productOneTotalAmount.toFixed(2)}$ <br>
        2. ${productName_2} (${productQuantity_2} pcs.) - ${productTwoTotalAmount.toFixed(2)}$ <br>
        <hr>
        Total Price: ${totalAllProductPrice.toFixed(2)}$`
        )
    }

    renderProduct()
}

