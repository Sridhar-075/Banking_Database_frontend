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
const repaymentReceipt =
    document.getElementById("repaymentReceipt");
let selectedLoanId = null;
const API_URL = "http://localhost:8000";

const customer = JSON.parse(
    sessionStorage.getItem("customer") || "null"
);
const createLoanForm =
    document.getElementById("createLoanForm");

const loanTypeSelect =
    document.getElementById("loanType");

const disbursementAccountSelect =
    document.getElementById("disbursementAccount");

const createLoanBtn =
    document.getElementById("createLoanBtn");

const createLoanMessage =
    document.getElementById("createLoanMessage");

const createLoanReceipt =
    document.getElementById("createLoanReceipt");

const loanContainer = document.getElementById("loanContainer");
const repaymentTable = document.getElementById("repaymentTable");
const repaymentTitle = document.getElementById("repaymentTitle");
const repaymentMessage = document.getElementById("repaymentMessage");
async function loadLoanTypes() {

    try {
        const response = await fetch(`${API_URL}/loan/types`);

        if (!response.ok) {
            throw new Error("Unable to load loan types.");
        }

        const loanTypes = await response.json();

        loanTypes.forEach(type => {

            const option = document.createElement("option");

            option.value = type.id;
            option.textContent =
                `${type.category} (${type.interest_rate}% p.a.)`;

            loanTypeSelect.appendChild(option);
        });

    } catch (error) {
        createLoanMessage.style.color = "#dc2626";
        createLoanMessage.textContent = error.message;
        createLoanBtn.disabled = true;
    }
}

async function loadDisbursementAccounts() {

    try {
        const response = await fetch(
            `${API_URL}/accounts/${customer["id"]}`
        );

        if (!response.ok) {
            throw new Error("Unable to load accounts.");
        }

        const accounts = await response.json();

        const activeAccounts = accounts.filter(
            account => account.status.toUpperCase() === "ACTIVE"
        );

        activeAccounts.forEach(account => {

            const option = document.createElement("option");

            option.value = account.account_number;

            option.textContent =
                `${account.account_type} - ${account.account_number}`;

            disbursementAccountSelect.appendChild(option);
        });

    } catch (error) {
        createLoanMessage.style.color = "#dc2626";
        createLoanMessage.textContent = error.message;
        createLoanBtn.disabled = true;
    }
}
if (!customer) {
    window.location.href = "login.html";
} else {
    loadLoans();
    loadLoanTypes();
    loadDisbursementAccounts();
}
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

    sessionStorage.removeItem("customer");

    window.location.href = "login.html";
});
function openRepaymentForm(loan) {

    selectedLoanId = loan.loan_id;

    repaymentFormSection.hidden = false;

    selectedLoanInfo.textContent =
        `${loan.category} Loan | Outstanding: ${formatCurrency(loan.principal_outstanding)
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
            throw new Error(data.detail || "Repayment failed.");
        }

        displayRepaymentReceipt(data);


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


createLoanForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const requestData = {
        customer_id: Number(customer["id"]),
        disbursement_account: Number(
            disbursementAccountSelect.value
        ),
        loan_type_id: Number(loanTypeSelect.value),
        principal_amount: Number(
            document.getElementById("principalAmount").value
        ),
        tenure_months: Number(
            document.getElementById("tenureMonths").value
        )
    };

    if (
        !Number.isFinite(requestData.principal_amount) ||
        requestData.principal_amount <= 0 ||
        !Number.isInteger(requestData.tenure_months) ||
        requestData.tenure_months < 1 ||
        requestData.tenure_months > 600
    ) {
        createLoanMessage.style.color = "#dc2626";
        createLoanMessage.textContent =
            "Please enter valid loan details.";
        return;
    }

    createLoanBtn.disabled = true;
    createLoanBtn.textContent = "Creating Loan...";

    createLoanMessage.textContent = "";
    createLoanReceipt.hidden = true;

    try {

        const response = await fetch(`${API_URL}/loan/create`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(requestData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.detail || "Loan creation failed."
            );
        }

        displayCreatedLoan(data);

        createLoanForm.reset();

        // Refresh the loan overview
        await loadLoans();

    } catch (error) {

        createLoanMessage.style.color = "#dc2626";
        createLoanMessage.textContent = error.message;

    } finally {

        createLoanBtn.disabled = false;
        createLoanBtn.textContent = "Create Loan";
    }
});

function displayCreatedLoan(data) {

    createLoanReceipt.hidden = false;

    document.getElementById("createdLoanId").textContent =
        data.loan_id;

    document.getElementById("createdTransactionId").textContent =
        data.transaction_id;

    document.getElementById("createdPrincipal").textContent =
        formatCurrency(data.principal_amount);

    document.getElementById("createdInterest").textContent =
        `${(Number(data.monthly_interest_rate) * 100).toFixed(3)}%`;

    document.getElementById("createdEmi").textContent =
        formatCurrency(data.emi_amount);

    document.getElementById("createdDueDate").textContent =
        formatDate(data.next_payment_due);

    createLoanReceipt.scrollIntoView({
        behavior: "smooth"
    });
}

function displayRepaymentReceipt(data) {

    repaymentReceipt.hidden = false;

    document.getElementById("receiptMessage").textContent =
        data.message;

    document.getElementById("receiptTransactionId").textContent =
        data.transaction_id;

    document.getElementById("receiptRepaymentId").textContent =
        data.repayment_id;

    document.getElementById("receiptInstallment").textContent =
        data.installment_number;

    document.getElementById("receiptDue").textContent =
        formatDate(data.installment_due);

    document.getElementById("receiptAmount").textContent =
        formatCurrency(data.amount_paid);

    document.getElementById("receiptInterest").textContent =
        formatCurrency(data.interest_paid);

    document.getElementById("receiptPrincipal").textContent =
        formatCurrency(data.principal_paid);

    document.getElementById("receiptPrevious").textContent =
        formatCurrency(data.previous_outstanding);

    document.getElementById("receiptNew").textContent =
        formatCurrency(data.new_outstanding);

    document.getElementById("receiptRefund").textContent =
        formatCurrency(data.amount_refund);

    document.getElementById("receiptStatus").textContent =
        data.loan_status;

    document.getElementById("receiptNextDue").textContent =
        data.next_payment_due
            ? formatDate(data.next_payment_due)
            : "No further payments";

    repaymentReceipt.scrollIntoView({
        behavior: "smooth"
    });
}