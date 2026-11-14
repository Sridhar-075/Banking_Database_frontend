
"use strict";

const API_URL = "http://localhost:8000";

let fetchedCustomers = [];
let fetchedBranches = [];
let fetchedAccounts = [];
let fetchedLoanTypes = [];

let notificationTimeout = null;

// ==========================================
// INITIALIZATION
// ==========================================

document.addEventListener("DOMContentLoaded", async () => {
    initNavigation();
    initLogout();
    initNotificationEvents();
    initCustomersSearch();
    initAccountsFilters();
    initAddLoanTypeForm();
    initCreateAccountForm();

    // Load independent resources together.
    const [customers, branches] = await Promise.all([
        loadCustomersModule(),
        loadBranchesModule()
    ]);

    // Accounts depend on customers.
    if (customers !== null) {
        await loadAccountsModule(customers);
    }

    await loadLoanRatesModule();
});

// ==========================================
// NAVIGATION AND LOGOUT
// ==========================================

function initNavigation() {
    const links = document.querySelectorAll(".sidebar nav a.nav-item");

    links.forEach(link => {
        link.addEventListener("click", event => {
            event.preventDefault();

            links.forEach(item => item.classList.remove("active"));
            link.classList.add("active");

            const target = document.querySelector(link.getAttribute("href"));
            if (target) {
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });
}

function initLogout() {
    const button = document.getElementById("logoutButton");

    if (button) {
        button.addEventListener("click", () => {
            if (confirm("Are you sure you want to log out?")) {
                window.location.href = "login.html";
            }
        });
    }
}

// ==========================================
// API AND DISPLAY HELPERS
// ==========================================

async function apiRequest(url, options = {}) {
    const response = await fetch(`${API_URL}${url}`, options);

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        const message =
            data.detail ||
            data.message ||
            `Request failed with HTTP ${response.status}`;

        throw new Error(message);
    }

    return data;
}

function escapeHtml(value) {
    if (value === null || value === undefined) return "";

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function formatCurrencyINR(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(Number(amount || 0));
}

function displayValue(value) {
    return value === null || value === undefined || value === ""
        ? "—"
        : String(value);
}

function setText(id, value) {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
}

function showTableMessage(tbodyId, columnCount, message) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;

    const row = document.createElement("tr");
    const cell = document.createElement("td");

    cell.colSpan = columnCount;
    cell.style.textAlign = "center";
    cell.style.padding = "25px";
    cell.textContent = message;

    row.appendChild(cell);
    tbody.replaceChildren(row);
}

// ==========================================
// CUSTOMERS
// Endpoint: GET /customers
// ==========================================

async function loadCustomersModule() {
    try {
        const customers = await apiRequest("/customers");

        if (!Array.isArray(customers)) {
            throw new Error("The customer endpoint did not return an array.");
        }

        fetchedCustomers = customers;

        setText("statTotalCustomers", customers.length);
        setText("customersCountBadge", `${customers.length} Customers`);

        populateCustomerDropdown(customers);
        renderCustomersTable(customers);

        return customers;

    } catch (error) {
        console.error("Customer loading error:", error);

        setText("statTotalCustomers", "Error");
        setText("customersCountBadge", "Failed to load");

        showTableMessage(
            "customersTbody",
            5,
            `Could not load customers: ${error.message}`
        );

        return null;
    }
}

function populateCustomerDropdown(customers) {
    const select = document.getElementById("accountCustomerSelect");
    if (!select) return;

    select.innerHTML = '<option value="">-- Select Customer --</option>';

    customers.forEach(customer => {
        const option = document.createElement("option");

        option.value = customer.id;
        option.textContent =
            `${customer.name} (Customer ID: #${customer.id})`;

        select.appendChild(option);
    });
}

function renderCustomersTable(customers) {
    const tbody = document.getElementById("customersTbody");
    const emptyMessage = document.getElementById("noCustomersMessage");

    if (!tbody) return;

    tbody.innerHTML = "";

    if (customers.length === 0) {
        showTableMessage("customersTbody", 5, "No customers found.");

        if (emptyMessage) emptyMessage.classList.remove("hidden");
        return;
    }

    if (emptyMessage) emptyMessage.classList.add("hidden");

    customers.forEach(customer => {
        const row = document.createElement("tr");

        const values = [
            customer.id,
            customer.name,
            customer.dob,
            customer.phone,
            customer.address
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = displayValue(value);
            row.appendChild(cell);
        });

        tbody.appendChild(row);
    });
}

function initCustomersSearch() {
    const search = document.getElementById("customersSearchInput");
    const reset = document.getElementById("resetCustomersFilterBtn");

    if (search) {
        search.addEventListener("input", () => {
            const query = search.value.trim().toLowerCase();

            const filtered = fetchedCustomers.filter(customer => {
                const searchable = [
                    customer.id,
                    customer.name,
                    customer.phone,
                    customer.address,
                    customer.dob
                ].join(" ").toLowerCase();

                return searchable.includes(query);
            });

            renderCustomersTable(filtered);
        });
    }

    if (reset) {
        reset.addEventListener("click", () => {
            if (search) search.value = "";
            renderCustomersTable(fetchedCustomers);
        });
    }
}

// ==========================================
// BRANCHES
// Endpoint: GET /branches/
// ==========================================

async function loadBranchesModule() {
    try {
        const branches = await apiRequest("/branches/");

        if (!Array.isArray(branches)) {
            throw new Error("The branch endpoint did not return an array.");
        }

        fetchedBranches = branches;

        setText("statTotalBranches", branches.length);
        setText("branchesCountBadge", `${branches.length} Branches`);

        renderBranchesTable(branches);
        populateBranchDropdown(branches);

        return branches;

    } catch (error) {
        console.error("Branch loading error:", error);

        setText("statTotalBranches", "Error");
        setText("branchesCountBadge", "Failed to load");

        showTableMessage(
            "branchesTbody",
            2,
            `Could not load branches: ${error.message}`
        );

        const select = document.getElementById("accountBranchSelect");

        if (select) {
            select.innerHTML =
                '<option value="">Unable to load branches</option>';
            select.disabled = true;
        }

        setText(
            "branchSelectNote",
            "Check that the backend is running and GET /branches/ is available."
        );

        return null;
    }
}

// The backend response may use branch_id/branch_name or id/name.
// Support either naming convention.
function getBranchId(branch) {
    return branch.branch_id ?? branch.id;
}

function getBranchName(branch) {
    return branch.branch_name ?? branch.name;
}

function renderBranchesTable(branches) {
    const tbody = document.getElementById("branchesTbody");
    if (!tbody) return;

    tbody.innerHTML = "";

    if (branches.length === 0) {
        showTableMessage("branchesTbody", 2, "No branches found.");
        return;
    }

    branches.forEach(branch => {
        const row = document.createElement("tr");

        const idCell = document.createElement("td");
        idCell.textContent = displayValue(getBranchId(branch));

        const nameCell = document.createElement("td");
        nameCell.textContent = displayValue(getBranchName(branch));

        row.append(idCell, nameCell);
        tbody.appendChild(row);
    });
}

function populateBranchDropdown(branches) {
    const select = document.getElementById("accountBranchSelect");
    const note = document.getElementById("branchSelectNote");

    if (!select) return;

    select.innerHTML = '<option value="">-- Select Branch --</option>';

    branches.forEach(branch => {
        const branchId = getBranchId(branch);
        const branchName = getBranchName(branch);

        if (branchId === null || branchId === undefined) return;

        const option = document.createElement("option");
        option.value = branchId;
        option.textContent =
            `${branchName || "Branch"} (ID: ${branchId})`;

        select.appendChild(option);
    });

    select.disabled = branches.length === 0;

    if (note) {
        note.textContent = branches.length
            ? `${branches.length} branches available.`
            : "No branches are currently available.";
    }
}

function getBranchDisplayName(branchId) {
    const branch = fetchedBranches.find(
        item => String(getBranchId(item)) === String(branchId)
    );

    return branch
        ? getBranchName(branch) || `Branch #${branchId}`
        : `Branch #${branchId}`;
}

// ==========================================
// LOAN TYPES
// GET /loan/types
// POST /loan_type/add
// ==========================================

async function loadLoanRatesModule() {
    try {
        const loanTypes = await apiRequest("/loan/types");

        if (!Array.isArray(loanTypes)) {
            throw new Error("The loan endpoint did not return an array.");
        }

        fetchedLoanTypes = loanTypes;

        setText("statAvailableLoanTypes", loanTypes.length);
        setText("loanTypesCountBadge", `${loanTypes.length} Loan Types`);

        renderLoanTypesTable(loanTypes);

        return loanTypes;

    } catch (error) {
        console.error("Loan type loading error:", error);

        setText("statAvailableLoanTypes", "Error");
        setText("loanTypesCountBadge", "Failed to load");

        showTableMessage(
            "loanRatesTbody",
            3,
            `Could not load loan types: ${error.message}`
        );

        return null;
    }
}

function renderLoanTypesTable(loanTypes) {
    const tbody = document.getElementById("loanRatesTbody");
    if (!tbody) return;

    tbody.innerHTML = "";

    if (loanTypes.length === 0) {
        showTableMessage("loanRatesTbody", 3, "No loan types available.");
        return;
    }

    loanTypes.forEach(loan => {
        const row = document.createElement("tr");

        const values = [
            loan.id ?? loan.loan_type_id,
            loan.category,
            loan.interest_rate
        ];

        values.forEach((value, index) => {
            const cell = document.createElement("td");

            if (index === 2 && value !== null && value !== undefined) {
                cell.textContent = `${value}%`;
            } else {
                cell.textContent = displayValue(value);
            }

            row.appendChild(cell);
        });

        tbody.appendChild(row);
    });
}

function initAddLoanTypeForm() {
    const form = document.getElementById("addLoanTypeForm");
    const submitButton = document.getElementById("addLoanTypeSubmitBtn");

    if (!form) return;

    form.addEventListener("submit", async event => {
        event.preventDefault();

        const categoryInput = document.getElementById("loanCategoryInput");
        const rateInput = document.getElementById("loanInterestRateInput");

        const category = categoryInput.value.trim();
        const interestRate = Number(rateInput.value);

        if (!category) {
            showNotification("Enter a loan category.", "warning");
            return;
        }

        if (
            !Number.isFinite(interestRate) ||
            interestRate <= 0 ||
            interestRate > 100
        ) {
            showNotification(
                "Interest rate must be greater than 0 and at most 100%.",
                "warning"
            );
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Adding Loan Type...";

        try {
            // This matches the existing FastAPI addLoanType request schema.
            const result = await apiRequest("/loan_type/add", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    category: category,
                    interest_rate: interestRate
                })
            });

            showNotification(
                `Loan type "${result.category || category}" added successfully. ID: #${result.loan_type_id}.`,
                "success"
            );

            form.reset();

            // Fetch the updated database records.
            await loadLoanRatesModule();

        } catch (error) {
            console.error("Add loan type error:", error);
            showNotification(
                `Could not add loan type: ${error.message}`,
                "warning"
            );

        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Add Loan Type";
        }
    });
}

// ==========================================
// ACCOUNTS
// GET /accounts/{customer_id}
// ==========================================

async function loadAccountsModule(customers) {
    try {
        if (!Array.isArray(customers)) {
            throw new Error("Invalid customer list.");
        }

        const accountLists = await Promise.all(
            customers.map(async customer => {
                const accounts = await apiRequest(
                    `/accounts/${customer.id}`
                );

                if (!Array.isArray(accounts)) {
                    throw new Error(
                        `Invalid account response for customer ${customer.id}.`
                    );
                }

                return accounts.map(account => ({
                    ...account,
                    customer_id: customer.id,
                    customer_name: customer.name
                }));
            })
        );

        fetchedAccounts = accountLists.flat();

        setText("statTotalAccounts", fetchedAccounts.length);
        setText("accountsCountBadge", `${fetchedAccounts.length} Accounts`);

        renderAccountsTable(fetchedAccounts);

    } catch (error) {
        console.error("Account loading error:", error);

        setText("statTotalAccounts", "Error");
        setText("accountsCountBadge", "Failed to load");

        showTableMessage(
            "accountsTbody",
            8,
            `Could not load accounts: ${error.message}`
        );
    }
}

function renderAccountsTable(accounts) {
    const tbody = document.getElementById("accountsTbody");
    const emptyMessage = document.getElementById("noAccountsMessage");

    if (!tbody) return;

    tbody.innerHTML = "";

    if (accounts.length === 0) {
        showTableMessage("accountsTbody", 8, "No accounts found.");

        if (emptyMessage) emptyMessage.classList.remove("hidden");
        return;
    }

    if (emptyMessage) emptyMessage.classList.add("hidden");

    accounts.forEach(account => {
        const row = document.createElement("tr");

        const values = [
            account.account_no,
            account.customer_id,
            account.customer_name,
            account.account_type,
            getBranchDisplayName(account.branch_id),
            formatCurrencyINR(account.balance),
            account.opened_on,
            account.status
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = displayValue(value);
            row.appendChild(cell);
        });

        tbody.appendChild(row);
    });
}

function applyAccountFilters() {
    const searchInput = document.getElementById("accountsSearchInput");
    const typeFilter = document.getElementById("accountsTypeFilter");
    const statusFilter = document.getElementById("accountsStatusFilter");

    const query = searchInput.value.trim().toLowerCase();
    const selectedType = typeFilter.value.toLowerCase();
    const selectedStatus = statusFilter.value.toLowerCase();

    const filtered = fetchedAccounts.filter(account => {
        const searchable = [
            account.account_no,
            account.customer_id,
            account.customer_name,
            account.account_type,
            getBranchDisplayName(account.branch_id),
            account.balance,
            account.status
        ].join(" ").toLowerCase();

        const matchesSearch = searchable.includes(query);

        const matchesType =
            selectedType === "all" ||
            String(account.account_type).toLowerCase() === selectedType;

        const matchesStatus =
            selectedStatus === "all" ||
            String(account.status).toLowerCase() === selectedStatus;

        return matchesSearch && matchesType && matchesStatus;
    });

    renderAccountsTable(filtered);
}

function initAccountsFilters() {
    const searchInput = document.getElementById("accountsSearchInput");
    const typeFilter = document.getElementById("accountsTypeFilter");
    const statusFilter = document.getElementById("accountsStatusFilter");
    const resetButton = document.getElementById("resetAccountsFilterBtn");

    if (searchInput) {
        searchInput.addEventListener("input", applyAccountFilters);
    }

    if (typeFilter) {
        typeFilter.addEventListener("change", applyAccountFilters);
    }

    if (statusFilter) {
        statusFilter.addEventListener("change", applyAccountFilters);
    }

    if (resetButton) {
        resetButton.addEventListener("click", () => {
            searchInput.value = "";
            typeFilter.value = "all";
            statusFilter.value = "all";
            renderAccountsTable(fetchedAccounts);
        });
    }
}

// ==========================================
// CREATE ACCOUNT
// POST /account/create
// POST /account/deposit
// ==========================================

function initCreateAccountForm() {
    const form = document.getElementById("createAccountForm");
    const submitButton = document.getElementById("createAccountSubmitBtn");

    if (!form) return;

    form.addEventListener("submit", async event => {
        event.preventDefault();

        const customerId = Number(
            document.getElementById("accountCustomerSelect").value
        );

        const branchId = Number(
            document.getElementById("accountBranchSelect").value
        );

        const accountType =
            document.getElementById("accountTypeSelect").value;

        const initialDeposit = Number(
            document.getElementById("initialDepositInput").value
        );

        if (!customerId || !Number.isFinite(customerId)) {
            showNotification("Please select a customer.", "warning");
            return;
        }

        if (!branchId || !Number.isFinite(branchId)) {
            showNotification("Please select a branch.", "warning");
            return;
        }

        if (!["Savings", "Current"].includes(accountType)) {
            showNotification("Select a valid account type.", "warning");
            return;
        }

        if (!Number.isFinite(initialDeposit) || initialDeposit < 0) {
            showNotification(
                "Initial deposit must be zero or greater.",
                "warning"
            );
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Creating Account...";

        let newAccountNo = null;

        try {
            const createdAccount = await apiRequest("/account/create", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    customer_id: customerId,
                    branch_id: branchId,
                    account_type: accountType
                })
            });

            newAccountNo = createdAccount.account_no;

            if (!newAccountNo) {
                throw new Error(
                    "The server did not return the new account number."
                );
            }

            if (initialDeposit > 0) {
                submitButton.textContent = "Processing Deposit...";

                const depositResult = await apiRequest("/account/deposit", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        account_no: Number(newAccountNo),
                        amount: initialDeposit
                    })
                });

                showNotification(
                    `Account #${newAccountNo} created. Initial deposit successful. Transaction ID: #${depositResult.transaction_id}.`,
                    "success"
                );

            } else {
                showNotification(
                    `Account #${newAccountNo} created successfully.`,
                    "success"
                );
            }

            form.reset();

            // Refresh the account list and dashboard count.
            await loadAccountsModule(fetchedCustomers);

        } catch (error) {
            console.error("Account creation error:", error);

            if (newAccountNo) {
                showNotification(
                    `Account #${newAccountNo} was created, but the subsequent operation failed: ${error.message}`,
                    "warning"
                );

                await loadAccountsModule(fetchedCustomers);
            } else {
                showNotification(
                    `Account creation failed: ${error.message}`,
                    "warning"
                );
            }

        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Create Account";
        }
    });
}

// ==========================================
// NOTIFICATIONS
// ==========================================

function initNotificationEvents() {
    const closeButton = document.getElementById("notificationClose");

    if (closeButton) {
        closeButton.addEventListener("click", hideNotification);
    }
}

function showNotification(message, type = "info") {
    const banner = document.getElementById("actionNotification");
    const messageElement = document.getElementById("notificationMessage");

    if (!banner || !messageElement) {
        alert(message);
        return;
    }

    if (notificationTimeout) {
        clearTimeout(notificationTimeout);
    }

    messageElement.textContent = message;
    banner.className = `notification-banner ${type}`;
    banner.classList.remove("hidden");

    notificationTimeout = setTimeout(hideNotification, 8000);
}

function hideNotification() {
    const banner = document.getElementById("actionNotification");

    if (banner) {
        banner.classList.add("hidden");
    }
}
