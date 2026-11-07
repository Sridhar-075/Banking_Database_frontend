const repaymentFormSection =
    document.getElementById("repaymentFormSection");

const repaymentForm =
    document.getElementById("repaymentForm");

const repaymentAmount =
    document.getElementById("repaymentAmount");

const selectedLoanInfo =
    document.getElementById("selectedLoanInfo");

const repaymentFormMessage =
    document.getElementById("repaymentFormMessage");

const repayBtn =
    document.getElementById("repayBtn");

let selectedLoanId = null;
const API_URL = "http://localhost:8000";

const customer = JSON.parse(
    sessionStorage.getItem("customer") || "null"
);


const loanContainer = document.getElementById("loanContainer");
const repaymentTable = document.getElementById("repaymentTable");
const repaymentTitle = document.getElementById("repaymentTitle");
const repaymentMessage = document.getElementById("repaymentMessage");


// Format amount as Indian currency
function formatCurrency(amount) {
    return Number(amount).toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    });
}


// Format date without accidentally shifting date-only values
function formatDate(dateString) {
    if (!dateString) return "-";

    const [year, month, day] = dateString.split("T")[0].split("-");

    return `${day}/${month}/${year}`;
}


// Check login
if (!customer) {
    window.location.href = "login.html";
} else {
    loadLoans();
}


// Fetch all loans belonging to the customer
async function loadLoans() {

    try {
        const response = await fetch(
            `${API_URL}/loans/${customer["id"]}`
        );

        if (!response.ok) {
            throw new Error("Unable to fetch loans.");
        }

        const loans = await response.json();

        displayLoans(loans);

    } catch (error) {
        loanContainer.textContent = error.message;
    }
}


// Display loan cards
function displayLoans(loans) {

    loanContainer.innerHTML = "";

    if (loans.length === 0) {
        loanContainer.textContent = "You currently have no loans.";
        return;
    }

    loans.forEach(loan => {

        const card = document.createElement("div");
        card.className = "loan-card";

        const header = document.createElement("div");
        header.className = "loan-card-header";

        const heading = document.createElement("h3");
        heading.textContent = `${loan.category} Loan`;

        const status = document.createElement("span");
        status.className = "loan-status";

        const isActive = loan.status.toUpperCase() === "ACTIVE";

        status.classList.add(
            isActive ? "status-active" : "status-closed"
        );

        status.textContent = loan.status;

        header.append(heading, status);


        const info = document.createElement("div");
        info.className = "loan-info";

        const annualInterestRate =
            Number(loan.interest_rate_monthly) * 1200;

        const details = [
            ["Loan ID", loan.loan_id],
            ["Original Principal", formatCurrency(loan.principal_amount)],
            ["Monthly EMI", formatCurrency(loan.emi_amount)],
            ["Annual Interest Rate", `${annualInterestRate.toFixed(2)}%`],
            ["Tenure", `${loan.tenure_months} months`],
            ["Disbursement Account", loan.disbursement_account]
        ];

        details.forEach(([label, value]) => {

            const item = document.createElement("div");
            item.className = "info-item";

            const labelElement = document.createElement("p");
            labelElement.textContent = label;

            const valueElement = document.createElement("p");
            valueElement.textContent = value;

            item.append(labelElement, valueElement);
            info.appendChild(item);
        });


        const outstanding = document.createElement("div");
        outstanding.className = "outstanding";

        const outstandingLabel = document.createElement("p");
        outstandingLabel.textContent = "Outstanding Principal";

        const outstandingValue = document.createElement("p");
        outstandingValue.textContent =
            formatCurrency(loan.principal_outstanding);

        outstanding.append(outstandingLabel, outstandingValue);


        const nextPayment = document.createElement("div");
        nextPayment.className = "next-payment";

        if (isActive) {
            nextPayment.textContent =
                `Next Installment: ${loan.next_installment_number} | ` +
                `Due Date: ${formatDate(loan.next_payment_due)}`;
        } else {
            nextPayment.textContent = "This loan has been closed.";
        }


        const historyButton = document.createElement("button");
        historyButton.className = "history-btn";
        historyButton.textContent = "View Repayment History";
        
        historyButton.addEventListener("click", () => {
            loadRepayments(loan.loan_id, loan.category);
        });


        card.append(
            header,
            info,
            outstanding,
            nextPayment,
            historyButton
        );
        if (isActive) {
            const repayButton = document.createElement("button");

            repayButton.className = "history-btn";
            repayButton.style.marginTop = "10px";
            repayButton.textContent = "Make Repayment";

            repayButton.addEventListener("click", () => {
                openRepaymentForm(loan);
            });

            card.appendChild(repayButton);
        }

        loanContainer.appendChild(card);
    });
}


// Fetch repayment history for a selected loan
async function loadRepayments(loanId, category) {

    repaymentTable.innerHTML = `
        <tr>
            <td colspan="7">Loading repayment history...</td>
        </tr>
    `;

    repaymentTitle.textContent = `${category} Loan - Repayment History`;
    repaymentMessage.textContent = "";

    try {

        const response = await fetch(
            `${API_URL}/loans/${customer["id"]}/${loanId}/repayments`
        );

        if (!response.ok) {
            throw new Error("Unable to fetch repayment history.");
        }

        const repayments = await response.json();

        displayRepayments(repayments);

        // Scroll to repayment history
        document.getElementById("repaymentSection").scrollIntoView({
            behavior: "smooth"
        });

    } catch (error) {

        repaymentTable.innerHTML = "";
        repaymentMessage.textContent = error.message;
    }
}


// Display repayment records
function displayRepayments(repayments) {

    repaymentTable.innerHTML = "";

    if (repayments.length === 0) {
        repaymentTable.innerHTML = `
            <tr>
                <td colspan="7">No repayments recorded for this loan.</td>
            </tr>
        `;
        return;
    }

    repayments.forEach(repayment => {

        const totalPaid =
            Number(repayment.interest_paid) +
            Number(repayment.principal_paid);

        const row = document.createElement("tr");

        const values = [
            repayment.installment_number,
            formatDate(repayment.payment_due),
            formatDate(repayment.payment_date),
            formatCurrency(repayment.interest_paid),
            formatCurrency(repayment.principal_paid),
            formatCurrency(totalPaid),
            repayment.transaction_id
        ];

        values.forEach(value => {

            const cell = document.createElement("td");
            cell.textContent = value;

            row.appendChild(cell);
        });

        repaymentTable.appendChild(row);
    });
}


// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {

    sessionStorage.removeItem("customer_id");

    window.location.href = "login.html";
});
function openRepaymentForm(loan) {

    selectedLoanId = loan.loan_id;

    repaymentFormSection.hidden = false;

    selectedLoanInfo.textContent =
        `${loan.category} Loan | Outstanding: ${
            formatCurrency(loan.principal_outstanding)
        } | EMI: ${formatCurrency(loan.emi_amount)}`;

    repaymentAmount.value = "";
    repaymentFormMessage.textContent = "";

    repaymentFormSection.scrollIntoView({
        behavior: "smooth"
    });
}

repaymentForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const amount = Number(repaymentAmount.value);

    if (!selectedLoanId || !Number.isFinite(amount) || amount <= 0) {
        repaymentFormMessage.textContent =
            "Please enter a valid repayment amount.";
        return;
    }

    repayBtn.disabled = true;
    repayBtn.textContent = "Processing...";

    repaymentFormMessage.textContent = "";

    try {

        const response = await fetch(
            `${API_URL}/loan/repay/${selectedLoanId}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    amount: amount
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.detail || "Repayment failed."
            );
        }

        repaymentFormMessage.style.color = "#16a34a";
        repaymentFormMessage.textContent =
            "Loan repayment successful!";

        // Refresh loan balances and repayment history
        await loadLoans();
        await loadRepayments(selectedLoanId, "Loan");

        repaymentAmount.value = "";

    } catch (error) {

        repaymentFormMessage.style.color = "#dc2626";
        repaymentFormMessage.textContent = error.message;

    } finally {

        repayBtn.disabled = false;
        repayBtn.textContent = "Confirm Repayment";
    }
});
document.getElementById("cancelRepaymentBtn")
    .addEventListener("click", () => {

        repaymentFormSection.hidden = true;
        selectedLoanId = null;
        repaymentForm.reset();
        repaymentFormMessage.textContent = "";
    });