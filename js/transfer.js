const API_URL = "http://localhost:8000";

const customer = JSON.parse(
    sessionStorage.getItem("customer") || "null"
);

const sourceAccount =
    document.getElementById("sourceAccount");

const transferForm =
    document.getElementById("transferForm");

const transferButton =
    document.getElementById("transferButton");

const message =
    document.getElementById("message");

// Check login
if (!customer) {
    window.location.href = "login.html";
} else {
    loadAccounts();
}

// Fetch customer's accounts
async function loadAccounts() {
    try {
        const response = await fetch(
            `${API_URL}/accounts/${customer["id"]}`
        );

        if (!response.ok) {
            throw new Error("Could not load accounts.");
        }

        const accounts = await response.json();

        sourceAccount.innerHTML = "";

        const activeAccounts = accounts.filter(
            account =>
                String(account.status).toUpperCase() === "ACTIVE"
        );

        if (activeAccounts.length === 0) {
            sourceAccount.add(
                new Option("No active accounts available", "")
            );
            transferButton.disabled = true;
            return;
        }

        activeAccounts.forEach(account => {
            const option = document.createElement("option");

            option.value = account.account_number;
            option.textContent =
                `${account.account_type} - ${account.account_number} ` +
                `(₹${Number(account.balance).toFixed(2)})`;

            sourceAccount.appendChild(option);
        });

    } catch (error) {
        sourceAccount.innerHTML = "";
        sourceAccount.add(
            new Option("Could not load accounts", "")
        );

        showMessage(error.message, false);
        transferButton.disabled = true;
    }
}

// Submit transfer
transferForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    message.textContent = "";

    const source = Number(sourceAccount.value);

    const destination = Number(
        document.getElementById("destinationAccount").value
    );

    const amount = Number(
        document.getElementById("amount").value
    );

    if (source === destination) {
        showMessage(
            "Source and destination accounts cannot be the same.",
            false
        );
        return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
        showMessage("Enter a valid transfer amount.", false);
        return;
    }

    transferButton.disabled = true;
    transferButton.textContent = "Processing...";

    try {
        const response = await fetch(
            `${API_URL}/account/transfer`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    source_account: source,
                    destination_account: destination,
                    amount: amount
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.detail || "Transfer failed."
            );
        }

        showMessage(
            data.message || "Transfer completed successfully!",
            true
        );

        transferForm.reset();

        // Refresh account balances
        await loadAccounts();

    } catch (error) {
        showMessage(error.message, false);

    } finally {
        transferButton.disabled = false;
        transferButton.textContent = "Transfer Money";
    }
});

// Display messages
function showMessage(text, success) {
    message.textContent = text;

    message.className = success
        ? "success-message"
        : "error-message";
}

// Logout
document.getElementById("logoutButton").addEventListener(
    "click",
    () => {
        sessionStorage.clear();
        window.location.href = "login.html";
    }
);