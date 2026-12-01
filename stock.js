const threshold = 10;

let stock =
    JSON.parse(localStorage.getItem("stock")) || {
        Laptop: 20,
        Monitor: 15,
        Keyboard: 8,
        Mouse: 25
    };

let history =
    JSON.parse(localStorage.getItem("history")) || [];

displayStock();

function updateStock() {

    const product =
        document.getElementById("product").value;

    const movement =
        document.getElementById("movement").value;

    const quantity =
        parseInt(document.getElementById("quantity").value);

    const message =
        document.getElementById("message");

    if (isNaN(quantity) || quantity <= 0) {

        message.innerText =
            "Enter a valid quantity.";

        return;
    }

    if (
        movement === "Issue" &&
        quantity > stock[product]
    ) {

        message.innerText =
            "Insufficient stock.";

        return;
    }

    if (movement === "Receive") {

        stock[product] += quantity;

    } else {

        stock[product] -= quantity;
    }

    history.push({
        product,
        movement,
        quantity
    });
localStorage.setItem(
    "stock",
    JSON.stringify(stock)
);

localStorage.setItem(
    "history",
    JSON.stringify(history)
);

    displayStock();

    displayHistory();

    message.innerText =
        "Stock updated successfully.";
}

function displayStock() {

    const table =
        document.getElementById("stockTable");

    let html =
        "<tr><th>Product</th><th>Qty</th><th>Status</th></tr>";

    for (let item in stock) {

        let status = "OK";

        if (stock[item] <= threshold) {

            status = "LOW STOCK";
        }

        html +=
            `<tr>
                <td>${item}</td>
                <td>${stock[item]}</td>
                <td>${status}</td>
            </tr>`;
    }

    table.innerHTML = html;
}

function displayHistory() {

    const table =
        document.getElementById("historyTable");

    let html =
        "<tr><th>Product</th><th>Action</th><th>Qty</th></tr>";

    history.forEach(item => {

        html +=
            `<tr>
                <td>${item.product}</td>
                <td>${item.movement}</td>
                <td>${item.quantity}</td>
            </tr>`;
    });

    table.innerHTML = html;
}
function toggleTheme() {

    document.body.classList.toggle("dark-mode");

    const themeButton =
    document.getElementById("themeButton");

    if(document.body.classList.contains("dark-mode")) {

        localStorage.setItem("theme", "dark");

        if(themeButton){
            themeButton.textContent = "☀️";
        }

    } else {

        localStorage.setItem("theme", "light");

        if(themeButton){
            themeButton.textContent = "🌙";
        }
    }
}