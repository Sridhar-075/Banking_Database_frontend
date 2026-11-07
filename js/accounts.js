
const API_URL = "http://localhost:8000";

const customer = JSON.parse(
    sessionStorage.getItem("customer") || "null"
);

const accountsContainer =
    document.getElementById("accountsContainer");

const totalBalance =
    document.getElementById("totalBalance");

// Check login
if (!customer) {
    window.location.href = "login.html";
} else {
    loadAccounts();
}

// Fetch customer accounts
async function loadAccounts() {
    try {
        const response = await fetch(
            `${API_URL}/accounts/${customer["id"]}`
        );

        if (!response.ok) {
            throw new Error("Could not fetch accounts.");
        }

        const accounts = await response.json();

        accountsContainer.innerHTML = "";

        if (accounts.length === 0) {
            totalBalance.textContent = "₹0.00";
            accountsContainer.textContent =
                "You don't have any accounts yet.";
            return;
        }

        // Calculate total balance
        const total = accounts.reduce(
            (sum, account) => sum + Number(account.balance),
            0
        );

        totalBalance.textContent = formatCurrency(total);

        // Create account cards
        accounts.forEach(account => {
            const card = document.createElement("div");
            card.className = "account-card";

            const heading = document.createElement("h3");
            heading.textContent = `${account.account_type} Account`;

            const number = document.createElement("p");
            number.className = "account-number";
            number.textContent =
                `Account Number: ${account.account_number}`;

            const balance = document.createElement("p");
            balance.className = "balance";
            balance.textContent =
                formatCurrency(account.balance);

            const branch = document.createElement("p");
            branch.className = "account-info";
            branch.textContent =
                `Branch: ${account.branch_id}`;

            const openedOn = document.createElement("p");
            openedOn.className = "account-info";
            openedOn.textContent =
                `Opened On: ${account.opened_on}`;

            const status = document.createElement("span");
            status.className = "account-status";
            status.textContent = account.status;

            // Account actions
            const actions = document.createElement("div");
            actions.className = "account-actions";

            const transferLink = document.createElement("a");
            transferLink.href =
                `transfer.html?account=${encodeURIComponent(account.account_number)}`;
            transferLink.textContent = "Transfer";

            const transactionLink = document.createElement("a");
            transactionLink.href =
                `transactions.html?account=${encodeURIComponent(account.account_number)}`;
            transactionLink.textContent = "Transactions";

            actions.append(transferLink, transactionLink);

            card.append(
                heading,
                number,
                balance,
                branch,
                openedOn,
                status,
                actions
            );

            accountsContainer.appendChild(card);
        });

    } catch (error) {
        accountsContainer.textContent = error.message;
        accountsContainer.className = "accounts-container error-message";
    }
}

// Format currency in Indian Rupees
function formatCurrency(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(Number(amount));
}

// Logout
document.getElementById("logoutButton").addEventListener(
    "click",
    () => {
        sessionStorage.clear();
        window.location.href = "login.html";
    }
);
