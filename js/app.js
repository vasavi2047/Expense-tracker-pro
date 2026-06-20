// =========================
// GLOBAL VARIABLES
// =========================

let chart = null;

let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];


// =========================
// SAVE TO LOCAL STORAGE
// =========================

function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}


// =========================
// ADD TRANSACTION
// =========================

function addTransaction() {

    const description =
        document.getElementById("description").value;

    const amount =
        Number(document.getElementById("amount").value);

    const type =
        document.getElementById("type").value;

    if (
        description === "" ||
        amount <= 0
    ) {
        alert("Please enter valid data");
        return;
    }

    transactions.push({
        id: Date.now(),
        description,
        amount,
        type
    });

    saveTransactions();

    displayTransactions();

    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";
}


// =========================
// DELETE TRANSACTION
// =========================

function deleteTransaction(id) {

    transactions =
        transactions.filter(
            transaction =>
            transaction.id !== id
        );

    saveTransactions();

    displayTransactions();
}


// =========================
// DISPLAY TRANSACTIONS
// =========================

function displayTransactions() {

    const list =
        document.getElementById("transactions");

    list.innerHTML = "";

    let income = 0;
    let expense = 0;

    transactions.forEach(transaction => {

        const li =
            document.createElement("li");

        li.innerHTML = `
            <span>${transaction.description}</span>

            <span class="${
                transaction.type === "income"
                ? "income"
                : "expense"
            }">
                ${transaction.type}
            </span>

            <span>
                ₹${transaction.amount.toLocaleString()}
            </span>

            <button
                class="delete-btn"
                onclick="deleteTransaction(${transaction.id})">
                Delete
            </button>
        `;

        list.appendChild(li);

        if (
            transaction.type === "income"
        ) {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }

    });

    const balance =
        income - expense;

    document.getElementById("income").innerText =
        "₹" + income.toLocaleString();

    document.getElementById("expense").innerText =
        "₹" + expense.toLocaleString();

    document.getElementById("balance").innerText =
        "₹" + balance.toLocaleString();

    document.getElementById("savings").innerText =
        "₹" + balance.toLocaleString();

    updateChart(
        income,
        expense
    );
    updateBudget();
    updateReports();
}


// =========================
// SEARCH
// =========================

function searchTransactions() {

    const search =
        document
        .getElementById("search")
        .value
        .toLowerCase();

    const items =
        document.querySelectorAll(
            "#transactions li"
        );

    items.forEach(item => {

        if (
            item.innerText
            .toLowerCase()
            .includes(search)
        ) {
            item.style.display =
                "grid";
        } else {
            item.style.display =
                "none";
        }

    });
}


// =========================
// PIE CHART
// =========================

function updateChart(
    income,
    expense
) {

    const canvas =
        document.getElementById(
            "expenseChart"
        );

    if (!canvas) return;

    const ctx =
        document.getElementById("expenseChart").getContext("2d");

    if (chart !== null) {
        chart.destroy();
    }

    chart =
        new Chart(ctx, {

            type: "pie",

            data: {

                labels: [
                    "Income",
                    "Expense"
                ],

                datasets: [{
                    data: [
                        income,
                        expense
                    ],

                    backgroundColor: [
                        "#22c55e",
                        "#ef4444"
                    ],

                    borderWidth: 2
                }]
            },

            options: {

                responsive: true,

                plugins: {
                    legend: {
                        position: "bottom"
                    }
                }

            }

        });

}


// =========================
// INITIAL LOAD
// =========================

let monthlyBudget =
Number(
localStorage.getItem("budget")
) || 0;

function setBudget(){

    monthlyBudget =
    Number(
    document.getElementById(
    "budgetInput"
    ).value
    );

    localStorage.setItem(
    "budget",
    monthlyBudget
    );

    updateBudget();
}

function updateBudget(){

    let expense = 0;

    transactions.forEach(t=>{

        if(t.type==="expense"){
            expense += t.amount;
        }

    });

    document.getElementById(
    "budgetAmount"
    ).innerText =
    "₹" +
    monthlyBudget.toLocaleString();

    document.getElementById(
    "remainingBudget"
    ).innerText =
    "₹" +
    (
    monthlyBudget -
    expense
    ).toLocaleString();
}

function toggleDarkMode() {
    document.body.classList.toggle("dark");
}

if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
}

function updateReports(){

    let income = 0;
    let expense = 0;

    transactions.forEach(t => {

        if(t.type === "income"){
            income += t.amount;
        }
        else{
            expense += t.amount;
        }

    });

    document.getElementById(
        "reportIncome"
    ).innerText =
    "₹" + income.toLocaleString();

    document.getElementById(
        "reportExpense"
    ).innerText =
    "₹" + expense.toLocaleString();

    document.getElementById(
        "reportSavings"
    ).innerText =
    "₹" + (income-expense).toLocaleString();
}

function exportCSV(){

    let csv =
    "Description,Amount,Type\n";

    transactions.forEach(t => {

        csv +=
        `${t.description},${t.amount},${t.type}\n`;

    });

    const blob =
    new Blob([csv],
    {type:"text/csv"});

    const link =
    document.createElement("a");

    link.href =
    URL.createObjectURL(blob);

    link.download =
    "ExpensePro_Data.csv";

    link.click();
}
function resetData(){

    localStorage.clear();

    transactions = [];

    displayTransactions();

    location.reload();
}
displayTransactions();