function computeTotal(prices) {

    let total = 0;

    for (let i = 0; i < prices.length; i++) {
        let qty = parseInt(document.getElementById("qty" + i).value) || 0;
        total += qty * prices[i];
    }

    let age = parseInt(document.getElementById("age").value) || 0;

    let discount = 0;

    if (age >= 60) {
        discount = total * 0.12;
    }

    let finalTotal = total - discount;

    document.getElementById("originalTotal").innerText = "Original Total: ₱" + total.toFixed(2);
    document.getElementById("discount").innerText = "Discount (12%): ₱" + discount.toFixed(2);
    document.getElementById("finalTotal").innerText = "Final Payable: ₱" + finalTotal.toFixed(2);
}