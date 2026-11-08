/**
 * Admin Dashboard - Banking System (Frontend-Only Demonstration)
 * Modules:
 * 1. Summary Statistics & Navigation
 * 2. Create Accounts
 * 3. Manage Loan Interest Rates
 * 4. Add New Branches
 * 5. All Customers
 * 6. Manage Accounts Viewer
 */

// ==========================================
// 1. Initial Demonstration Data Store
// ==========================================

// Demonstration Customers (Aligned with database customer profiles)
let demoCustomers = [
    {
        id: 1,
        name: "Arun Kumar",
        email: "arun.kumar@example.com",
        phone: "9876543210",
        address: "Chennai, Tamil Nadu"
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya.sharma@example.com",
        phone: "9876543211",
        address: "Bengaluru, Karnataka"
    },
    {
        id: 3,
        name: "Rahul Menon",
        email: "rahul.menon@example.com",
        phone: "9876543212",
        address: "Kochi, Kerala"
    },
    {
        id: 4,
        name: "Sneha Reddy",
        email: "sneha.reddy@example.com",
        phone: "9876543213",
        address: "Hyderabad, Telangana"
    },
    {
        id: 5,
        name: "Vikram Singh",
        email: "vikram.singh@example.com",
        phone: "9876543214",
        address: "Mumbai, Maharashtra"
    },
    {
        id: 6,
        name: "Ananya Iyer",
        email: "ananya.iyer@example.com",
        phone: "9876543215",
        address: "Coimbatore, Tamil Nadu"
    },
    {
        id: 7,
        name: "Karthik Nair",
        email: "karthik.nair@example.com",
        phone: "9876543216",
        address: "Thiruvananthapuram, Kerala"
    },
    {
        id: 8,
        name: "Meera Das",
        email: "meera.das@example.com",
        phone: "9876543217",
        address: "Kolkata, West Bengal"
    }
];

// Demonstration Branches (Aligned with database branch table + codes)
let demoBranches = [
    {
        id: 1,
        code: "BR-CHE01",
        name: "Chennai Main Branch",
        city: "Chennai",
        state: "Tamil Nadu",
        address: "Mount Road, Anna Salai"
    },
    {
        id: 2,
        code: "BR-BLR01",
        name: "Bengaluru Branch",
        city: "Bengaluru",
        state: "Karnataka",
        address: "MG Road, Indiranagar"
    },
    {
        id: 3,
        code: "BR-COK01",
        name: "Kochi Branch",
        city: "Kochi",
        state: "Kerala",
        address: "Marine Drive, Ernakulam"
    }
];

// Demonstration Loan Types & Standard Annual Interest Rates
let demoLoanTypes = [
    {
        id: 1,
        category: "Home Loan",
        description: "Secured financing for residential purchase and property construction",
        rate: 8.50
    },
    {
        id: 2,
        category: "Personal Loan",
        description: "Unsecured multi-purpose personal credit facility",
        rate: 12.50
    },
    {
        id: 3,
        category: "Education Loan",
        description: "Subsidized loans for domestic and international higher education",
        rate: 7.25
    },
    {
        id: 4,
        category: "Vehicle Loan",
        description: "Auto financing for commercial and private passenger vehicles",
        rate: 9.00
    },
    {
        id: 5,
        category: "Business Loan",
        description: "Working capital and expansion credit lines for enterprises",
        rate: 10.50
    }
];

// Demonstration Bank Accounts
let demoAccounts = [
    {
        account_no: 1001,
        customer_id: 1,
        customer_name: "Arun Kumar",
        account_type: "Savings",
        branch: "Chennai Main Branch",
        balance: 14500.00,
        opened_on: "2024-01-15",
        status: "active"
    },
    {
        account_no: 1002,
        customer_id: 2,
        customer_name: "Priya Sharma",
        account_type: "Savings",
        branch: "Bengaluru Branch",
        balance: 0.00,
        opened_on: "2024-02-20",
        status: "closed"
    },
    {
        account_no: 1003,
        customer_id: 2,
        customer_name: "Priya Sharma",
        account_type: "Current",
        branch: "Bengaluru Branch",
        balance: 82400.00,
        opened_on: "2024-03-10",
        status: "active"
    },
    {
        account_no: 1004,
        customer_id: 3,
        customer_name: "Rahul Menon",
        account_type: "Current",
        branch: "Kochi Branch",
        balance: 0.00,
        opened_on: "2024-04-05",
        status: "active"
    },
    {
        account_no: 1005,
        customer_id: 4,
        customer_name: "Sneha Reddy",
        account_type: "Current",
        branch: "Bengaluru Branch",
        balance: 75000.00,
        opened_on: "2024-05-12",
        status: "active"
    },
    {
        account_no: 1006,
        customer_id: 4,
        customer_name: "Sneha Reddy",
        account_type: "Savings",
        branch: "Chennai Main Branch",
        balance: 12850.00,
        opened_on: "2024-06-01",
        status: "active"
    },
    {
        account_no: 1007,
        customer_id: 5,
        customer_name: "Vikram Singh",
        account_type: "Savings",
        branch: "Chennai Main Branch",
        balance: 250.50,
        opened_on: "2024-07-18",
        status: "active"
    },
    {
        account_no: 1008,
        customer_id: 1,
        customer_name: "Arun Kumar",
        account_type: "Current",
        branch: "Chennai Main Branch",
        balance: 35000.00,
        opened_on: "2024-08-09",
        status: "active"
    },
    {
        account_no: 1009,
        customer_id: 6,
        customer_name: "Ananya Iyer",
        account_type: "Savings",
        branch: "Bengaluru Branch",
        balance: 5400.00,
        opened_on: "2024-09-14",
        status: "active"
    },
    {
        account_no: 1010,
        customer_id: 7,
        customer_name: "Karthik Nair",
        account_type: "Savings",
        branch: "Kochi Branch",
        balance: 24100.00,
        opened_on: "2024-10-02",
        status: "active"
    },
    {
        account_no: 1011,
        customer_id: 7,
        customer_name: "Karthik Nair",
        account_type: "Current",
        branch: "Kochi Branch",
        balance: 50000.00,
        opened_on: "2024-10-15",
        status: "active"
    },
    {
        account_no: 1012,
        customer_id: 8,
        customer_name: "Meera Das",
        account_type: "Savings",
        branch: "Chennai Main Branch",
        balance: 18750.00,
        opened_on: "2024-10-22",
        status: "active"
    }
];

// Sequential generator for demonstration account numbers
let nextAccountNo = 1013;
let nextBranchId = 4;

// ==========================================
// 2. Lifecycle & Initialization
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    updateStatistics();
    initNavigation();
    initLogout();

    initCreateAccountsModule();
    initLoanRatesModule();
    initAddBranchModule();
    initCustomersModule();
    initAccountsModule();

    initNotificationEvents();
});

// ==========================================
// 3. Navigation & Summary Statistics
// ==========================================

/**
 * Calculates and updates Summary Statistics Cards
 */
function updateStatistics() {
    const elTotalCustomers = document.getElementById("statTotalCustomers");
    const elTotalAccounts = document.getElementById("statTotalAccounts");
    const elTotalBranches = document.getElementById("statTotalBranches");
    const elAvailableLoanTypes = document.getElementById("statAvailableLoanTypes");

    if (elTotalCustomers) elTotalCustomers.textContent = demoCustomers.length;
    if (elTotalAccounts) elTotalAccounts.textContent = demoAccounts.length;
    if (elTotalBranches) elTotalBranches.textContent = demoBranches.length;
    if (elAvailableLoanTypes) elAvailableLoanTypes.textContent = demoLoanTypes.length;

    // Badges
    const customersCountBadge = document.getElementById("customersCountBadge");
    if (customersCountBadge) {
        customersCountBadge.textContent = `${demoCustomers.length} Customers`;
    }

    const accountsCountBadge = document.getElementById("accountsCountBadge");
    if (accountsCountBadge) {
        accountsCountBadge.textContent = `${demoAccounts.length} Accounts`;
    }

    const loanTypesCountBadge = document.getElementById("loanTypesCountBadge");
    if (loanTypesCountBadge) {
        loanTypesCountBadge.textContent = `${demoLoanTypes.length} Products`;
    }
}

/**
 * Smooth Navigation between Sidebar items and sections
 */
function initNavigation() {
    const navLinks = document.querySelectorAll(".sidebar nav a.nav-item");

    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            navLinks.forEach(item => item.classList.remove("active"));
            link.classList.add("active");

            const targetId = link.getAttribute("href");
            if (targetId && targetId.startsWith("#")) {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
                }
            }
        });
    });
}

/**
 * Logout Handler
 */
function initLogout() {
    const logoutBtn = document.getElementById("logoutButton");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            const confirmed = confirm("Are you sure you want to log out of the Admin Panel?");
            if (confirmed) {
                window.location.href = "login.html";
            }
        });
    }
}

// ==========================================
// 4. Module 1: Create Accounts
// ==========================================

function initCreateAccountsModule() {
    populateCustomerDropdown();
    populateBranchDropdown();

    const form = document.getElementById("createAccountForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const customerSelect = document.getElementById("accountCustomerSelect");
        const branchSelect = document.getElementById("accountBranchSelect");
        const typeSelect = document.getElementById("accountTypeSelect");
        const depositInput = document.getElementById("initialDepositInput");

        const customerId = Number(customerSelect.value);
        const branchId = Number(branchSelect.value);
        const accountType = typeSelect.value;
        const initialDeposit = parseFloat(depositInput.value);

        // Validation
        if (!customerId || isNaN(customerId)) {
            alert("Please select a valid customer.");
            return;
        }

        if (!branchId || isNaN(branchId)) {
            alert("Please select a valid branch location.");
            return;
        }

        if (!accountType) {
            alert("Please select an account type.");
            return;
        }

        if (isNaN(initialDeposit) || initialDeposit < 0) {
            alert("Initial deposit amount cannot be negative.");
            return;
        }

        const customer = demoCustomers.find(c => c.id === customerId);
        const branch = demoBranches.find(b => b.id === branchId);

        if (!customer || !branch) {
            alert("Selected customer or branch does not exist.");
            return;
        }

        // Generate unique demonstration account number
        const assignedAccountNo = nextAccountNo++;
        const todayDate = new Date().toISOString().split("T")[0];

        // Create account record in demonstration state
        const newAccount = {
            account_no: assignedAccountNo,
            customer_id: customer.id,
            customer_name: customer.name,
            account_type: accountType,
            branch: branch.name,
            balance: initialDeposit,
            opened_on: todayDate,
            status: "active"
        };

        demoAccounts.unshift(newAccount);

        // Reset form
        form.reset();

        // Synchronize interface
        updateStatistics();
        applyAccountsFilters();

        // Notification
        showNotification(
            `Account #${assignedAccountNo} (${accountType}) successfully created for ${customer.name} with initial deposit of ${formatCurrencyINR(initialDeposit)}. (Frontend Demonstration)`,
            "success"
        );
    });
}

function populateCustomerDropdown() {
    const customerSelect = document.getElementById("accountCustomerSelect");
    if (!customerSelect) return;

    // Preserve the first placeholder option
    customerSelect.innerHTML = `<option value="" disabled selected>-- Select an existing customer --</option>`;

    demoCustomers.forEach(customer => {
        const option = document.createElement("option");
        option.value = customer.id;
        option.textContent = `${customer.name} (ID: ${customer.id}) — ${customer.address}`;
        customerSelect.appendChild(option);
    });
}

function populateBranchDropdown() {
    const branchSelect = document.getElementById("accountBranchSelect");
    if (!branchSelect) return;

    // Preserve the first placeholder option
    branchSelect.innerHTML = `<option value="" disabled selected>-- Select a branch location --</option>`;

    demoBranches.forEach(branch => {
        const option = document.createElement("option");
        option.value = branch.id;
        option.textContent = `${branch.name} [${branch.code}] — ${branch.city}`;
        branchSelect.appendChild(option);
    });
}

// ==========================================
// 5. Module 2: Manage Loan Interest Rates
// ==========================================

function initLoanRatesModule() {
    renderLoanRatesTable();
}

function renderLoanRatesTable() {
    const tbody = document.getElementById("loanRatesTbody");
    if (!tbody) return;

    tbody.innerHTML = "";

    demoLoanTypes.forEach(loan => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td><strong>${escapeHtml(loan.category)}</strong></td>
            <td style="color: #64748b; font-size: 13px;">${escapeHtml(loan.description)}</td>
            <td>
                <span class="rate-current">${loan.rate.toFixed(2)}%</span>
            </td>
            <td>
                <div class="rate-input-group">
                    <input
                        type="number"
                        class="rate-input"
                        id="newRateInput_${loan.id}"
                        min="0.01"
                        max="100.00"
                        step="0.05"
                        value="${loan.rate.toFixed(2)}"
                        aria-label="New interest rate for ${escapeHtml(loan.category)}"
                    >
                    <span style="font-size: 13px; color: #64748b;">% p.a.</span>
                </div>
            </td>
            <td class="text-center">
                <button
                    type="button"
                    class="btn-sm btn-primary"
                    onclick="handleUpdateLoanRate(${loan.id})"
                >
                    Update Rate
                </button>
            </td>
        `;

        tbody.appendChild(row);
    });
}

window.handleUpdateLoanRate = function(loanId) {
    const loan = demoLoanTypes.find(l => l.id === loanId);
    if (!loan) return;

    const input = document.getElementById(`newRateInput_${loanId}`);
    if (!input) return;

    const newRate = parseFloat(input.value);

    // Validate interest rate
    if (isNaN(newRate) || newRate <= 0 || newRate > 100) {
        alert("Please enter a valid positive interest rate percentage between 0.01% and 100.00%.");
        input.value = loan.rate.toFixed(2);
        input.focus();
        return;
    }

    if (newRate === loan.rate) {
        alert(`The entered rate (${newRate.toFixed(2)}%) is the same as the current rate.`);
        return;
    }

    const prevRate = loan.rate;
    const confirmMessage =
        `Confirm Loan Interest Rate Modification:\n\n` +
        `• Loan Product: ${loan.category}\n` +
        `• Previous Rate: ${prevRate.toFixed(2)}% p.a.\n` +
        `• New Proposed Rate: ${newRate.toFixed(2)}% p.a.\n\n` +
        `[Frontend Demonstration: This updates local JavaScript state.]`;

    const confirmed = confirm(confirmMessage);
    if (!confirmed) {
        input.value = prevRate.toFixed(2);
        return;
    }

    // Update in local demonstration store
    loan.rate = newRate;

    renderLoanRatesTable();

    showNotification(
        `Interest rate for ${loan.category} successfully updated from ${prevRate.toFixed(2)}% to ${newRate.toFixed(2)}% p.a. (Frontend Demonstration)`,
        "success"
    );
};

// ==========================================
// 6. Module 3: Add New Branches
// ==========================================

function initAddBranchModule() {
    renderBranchesTable();

    const form = document.getElementById("addBranchForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const nameInput = document.getElementById("branchNameInput");
        const codeInput = document.getElementById("branchCodeInput");
        const cityInput = document.getElementById("branchCityInput");
        const stateInput = document.getElementById("branchStateInput");
        const addressInput = document.getElementById("branchAddressInput");

        const branchName = nameInput.value.trim();
        const branchCode = codeInput.value.trim().toUpperCase();
        const branchCity = cityInput.value.trim();
        const branchState = stateInput.value.trim();
        const branchAddress = addressInput.value.trim();

        // Validation
        if (!branchName || !branchCode || !branchCity || !branchState || !branchAddress) {
            alert("All branch fields are required.");
            return;
        }

        // Prevent duplicate branch code
        const codeExists = demoBranches.some(b => b.code.toUpperCase() === branchCode);
        if (codeExists) {
            alert(`A branch with code "${branchCode}" already exists. Please choose a unique branch code.`);
            codeInput.focus();
            return;
        }

        const confirmMessage =
            `Confirm New Branch Registration:\n\n` +
            `• Branch Code: ${branchCode}\n` +
            `• Branch Name: ${branchName}\n` +
            `• Location: ${branchCity}, ${branchState}\n` +
            `• Address: ${branchAddress}\n\n` +
            `[Frontend Demonstration: This adds the branch to local JavaScript state.]`;

        const confirmed = confirm(confirmMessage);
        if (!confirmed) return;

        // Add to demonstration state
        const newBranch = {
            id: nextBranchId++,
            code: branchCode,
            name: branchName,
            city: branchCity,
            state: branchState,
            address: branchAddress
        };

        demoBranches.push(newBranch);

        // Reset form
        form.reset();

        // Synchronize interface
        updateStatistics();
        renderBranchesTable();
        populateBranchDropdown(); // Make immediately available in Create Accounts dropdown!

        showNotification(
            `New branch "${branchName}" (${branchCode}) has been registered into the network. (Frontend Demonstration)`,
            "success"
        );
    });
}

function renderBranchesTable() {
    const tbody = document.getElementById("branchesTbody");
    if (!tbody) return;

    tbody.innerHTML = "";

    demoBranches.forEach(branch => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>#${branch.id}</td>
            <td class="font-mono"><strong>${escapeHtml(branch.code)}</strong></td>
            <td><strong>${escapeHtml(branch.name)}</strong></td>
            <td>${escapeHtml(branch.city)}</td>
            <td>${escapeHtml(branch.state)}</td>
            <td style="color: #64748b;">${escapeHtml(branch.address)}</td>
        `;

        tbody.appendChild(row);
    });
}

// ==========================================
// 7. Module 4: All Customers
// ==========================================

function initCustomersModule() {
    const searchInput = document.getElementById("customersSearchInput");
    const resetBtn = document.getElementById("resetCustomersFilterBtn");

    if (searchInput) {
        searchInput.addEventListener("input", applyCustomersSearch);
    }

    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            if (searchInput) searchInput.value = "";
            applyCustomersSearch();
        });
    }

    applyCustomersSearch();
}

function applyCustomersSearch() {
    const searchInput = document.getElementById("customersSearchInput");
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";

    const filtered = demoCustomers.filter(customer => {
        if (!query) return true;
        return (
            String(customer.id).includes(query) ||
            customer.name.toLowerCase().includes(query) ||
            customer.email.toLowerCase().includes(query) ||
            customer.phone.includes(query) ||
            customer.address.toLowerCase().includes(query)
        );
    });

    renderCustomersTable(filtered);
}

function renderCustomersTable(customers) {
    const tbody = document.getElementById("customersTbody");
    const emptyState = document.getElementById("noCustomersMessage");

    if (!tbody) return;

    tbody.innerHTML = "";

    if (customers.length === 0) {
        if (emptyState) emptyState.classList.remove("hidden");
        return;
    }

    if (emptyState) emptyState.classList.add("hidden");

    customers.forEach(customer => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>#${customer.id}</td>
            <td><strong>${escapeHtml(customer.name)}</strong></td>
            <td style="color: #1e40af;">${escapeHtml(customer.email)}</td>
            <td class="font-mono">${escapeHtml(customer.phone)}</td>
            <td style="color: #64748b;">${escapeHtml(customer.address)}</td>
        `;

        tbody.appendChild(row);
    });
}

// ==========================================
// 8. Module 5: Manage Accounts Viewer
// ==========================================

function initAccountsModule() {
    const searchInput = document.getElementById("accountsSearchInput");
    const typeFilter = document.getElementById("accountsTypeFilter");
    const statusFilter = document.getElementById("accountsStatusFilter");
    const resetBtn = document.getElementById("resetAccountsFilterBtn");

    if (searchInput) searchInput.addEventListener("input", applyAccountsFilters);
    if (typeFilter) typeFilter.addEventListener("change", applyAccountsFilters);
    if (statusFilter) statusFilter.addEventListener("change", applyAccountsFilters);

    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            if (searchInput) searchInput.value = "";
            if (typeFilter) typeFilter.value = "all";
            if (statusFilter) statusFilter.value = "all";
            applyAccountsFilters();
        });
    }

    applyAccountsFilters();
}

function applyAccountsFilters() {
    const searchInput = document.getElementById("accountsSearchInput");
    const typeFilter = document.getElementById("accountsTypeFilter");
    const statusFilter = document.getElementById("accountsStatusFilter");

    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const selectedType = typeFilter ? typeFilter.value : "all";
    const selectedStatus = statusFilter ? statusFilter.value : "all";

    const filtered = demoAccounts.filter(acc => {
        const typeMatches = (selectedType === "all") || (acc.account_type === selectedType);
        const statusMatches = (selectedStatus === "all") || (acc.status === selectedStatus);

        const queryMatches = !query ||
            String(acc.account_no).includes(query) ||
            String(acc.customer_id).includes(query) ||
            acc.customer_name.toLowerCase().includes(query) ||
            acc.branch.toLowerCase().includes(query);

        return typeMatches && statusMatches && queryMatches;
    });

    renderAccountsTable(filtered);
}

function renderAccountsTable(accounts) {
    const tbody = document.getElementById("accountsTbody");
    const emptyState = document.getElementById("noAccountsMessage");

    if (!tbody) return;

    tbody.innerHTML = "";

    if (accounts.length === 0) {
        if (emptyState) emptyState.classList.remove("hidden");
        return;
    }

    if (emptyState) emptyState.classList.add("hidden");

    accounts.forEach(acc => {
        const row = document.createElement("tr");

        let statusClass = "status-active";
        if (acc.status === "closed") statusClass = "status-closed";
        if (acc.status === "frozen") statusClass = "status-frozen";

        row.innerHTML = `
            <td class="font-mono"><strong>${acc.account_no}</strong></td>
            <td>#${acc.customer_id}</td>
            <td><strong>${escapeHtml(acc.customer_name)}</strong></td>
            <td>${escapeHtml(acc.account_type)}</td>
            <td>${escapeHtml(acc.branch)}</td>
            <td><strong>${formatCurrencyINR(acc.balance)}</strong></td>
            <td>${acc.opened_on}</td>
            <td>
                <span class="status-badge ${statusClass}">
                    ${acc.status}
                </span>
            </td>
        `;

        tbody.appendChild(row);
    });
}

// ==========================================
// 9. Notifications & Feedback
// ==========================================

let notificationTimeout = null;

function initNotificationEvents() {
    const closeBtn = document.getElementById("notificationClose");
    if (closeBtn) {
        closeBtn.addEventListener("click", hideNotification);
    }
}

function showNotification(message, type = "info") {
    const banner = document.getElementById("actionNotification");
    const messageSpan = document.getElementById("notificationMessage");

    if (!banner || !messageSpan) return;

    if (notificationTimeout) {
        clearTimeout(notificationTimeout);
    }

    messageSpan.textContent = message;
    banner.className = `notification-banner ${type}`;
    banner.classList.remove("hidden");

    notificationTimeout = setTimeout(() => {
        hideNotification();
    }, 6000);
}

function hideNotification() {
    const banner = document.getElementById("actionNotification");
    if (banner) {
        banner.classList.add("hidden");
    }
}

// ==========================================
// 10. Utility Functions
// ==========================================

/**
 * Format number as Indian Rupee (INR)
 */
function formatCurrencyINR(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(Number(amount));
}

/**
 * Escape special HTML characters to prevent XSS
 */
function escapeHtml(str) {
    if (!str) return "";
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
