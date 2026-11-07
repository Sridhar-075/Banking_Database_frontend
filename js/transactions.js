
const API_URL = "http://localhost:8000";

const customer = JSON.parse(
    sessionStorage.getItem("customer") || "null"
);

const transactionTable = document.getElementById("transactionTable");
const message = document.getElementById("message");

const accountFilter = document.getElementById("accountFilter");
const typeFilter = document.getElementById("typeFilter");
const dateFilter = document.getElementById("dateFilter");

const resetBtn = document.getElementById("resetBtn");

let transactions = [];

// Check whether customer is logged in
if (!customer) {
    window.location.href = "login.html";
} else {
    loadTransactions();
}


// Fetch transactions from backend
async function loadTransactions() {

    try {
        const response = await fetch(
            `${API_URL}/transactions/${customer["id"]}`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch transactions");
        }

        transactions = await response.json();

        populateAccountFilter();
        displayTransactions(transactions);

    } catch (error) {
        message.textContent = error.message;

        transactionTable.innerHTML = `
            <tr>
                <td colspan="7">Unable to load transactions.</td>
            </tr>
        `;
    }
}


// Populate account dropdown using accounts in transaction history
function populateAccountFilter() {

    const accountNumbers = [
        ...new Set(transactions.map(t => t.account_number))
    ];

    accountNumbers.forEach(accountNumber => {

        const option = document.createElement("option");

        option.value = accountNumber;
        option.textContent = accountNumber;

        accountFilter.appendChild(option);
    });
}


// Display transactions in the table
function displayTransactions(data) {

    transactionTable.innerHTML = "";

    message.textContent = "";

    if (data.length === 0) {
        transactionTable.innerHTML = `
            <tr>
                <td colspan="7">No transactions found.</td>
            </tr>
        `;
        return;
    }

    data.forEach(transaction => {

        const row = document.createElement("tr");

        const date = new Date(transaction.transaction_time);

        const formattedDate = date.toLocaleString();

        const entryType = transaction.entry_type.toUpperCase();

        const amount = Number(transaction.amount).toLocaleString(
            "en-IN",
            {
                style: "currency",
                currency: "INR"
            }
        );

        row.innerHTML = `
            <td>${transaction.transaction_id}</td>
            <td>${formattedDate}</td>
            <td>${transaction.transaction_type}</td>
            <td class="${entryType.toLowerCase()}">
                ${entryType}
            </td>
            <td>${amount}</td>
            <td>${transaction.account_number}</td>
            <td></td>
        `;

        // Use textContent for the description
        row.cells[6].textContent = transaction.description || "-";

        transactionTable.appendChild(row);
    });
}


// Apply filters
function applyFilters() {

    let filtered = [...transactions];

    const selectedAccount = accountFilter.value;
    const selectedType = typeFilter.value;
    const selectedDate = dateFilter.value;

    if (selectedAccount !== "all") {
        filtered = filtered.filter(
            t => String(t.account_number) === selectedAccount
        );
    }

    if (selectedType !== "all") {
        filtered = filtered.filter(
            t => t.entry_type.toUpperCase() === selectedType
        );
    }

    if (selectedDate) {
        filtered = filtered.filter(t => {

            const transactionDate = new Date(
                t.transaction_time
            ).toLocaleDateString("en-CA");

            return transactionDate === selectedDate;
        });
    }

    displayTransactions(filtered);
}


// Event listeners
accountFilter.addEventListener("change", applyFilters);

typeFilter.addEventListener("change", applyFilters);

dateFilter.addEventListener("change", applyFilters);

resetBtn.addEventListener("click", () => {

    accountFilter.value = "all";
    typeFilter.value = "all";
    dateFilter.value = "";

    displayTransactions(transactions);
});


// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {

    sessionStorage.removeItem("customer_id");

    window.location.href = "login.html";
});
