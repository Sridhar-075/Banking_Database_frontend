
const API_URL = "http://localhost:8000";


const customer = JSON.parse(
    sessionStorage.getItem("customer") || "null"
);

const accountsContainer =
    document.getElementById("accountsContainer");

// Check whether the customer has logged in
if (!customer) {
    window.location.href = "login.html";
} else {
    loadAccounts();
}

async function loadAccounts() {
    try {
        const response = await fetch(`${API_URL}/accounts/${customer["id"]}`);

        if (response.status === 401) {
            sessionStorage.clear();
            window.location.href = "login.html";
            return;
        }

        if (!response.ok) {
            throw new Error("Could not load accounts");
        }

        const accounts = await response.json();

        accountsContainer.innerHTML = "";

        if (accounts.length === 0) {
            accountsContainer.textContent = "No accounts found.";
            return;
        }

        accounts.forEach(account => {
            const card = document.createElement("div");
            card.className = "account-card";

            const heading = document.createElement("h3");
            heading.textContent = account.account_type;

            const number = document.createElement("p");
            number.textContent =
                `Account Number: ${account.account_number}`;

            const balance = document.createElement("p");
            balance.className = "balance";
            balance.textContent =
                `₹${Number(account.balance).toFixed(2)}`;

            card.append(heading, number, balance);
            accountsContainer.appendChild(card);
        });

    } catch (error) {
        accountsContainer.textContent = error.message;
    }
}

// Logout
document.getElementById("logoutButton").addEventListener(
    "click",
    () => {
        sessionStorage.clear();
        window.location.href = "login.html";
    }
);
