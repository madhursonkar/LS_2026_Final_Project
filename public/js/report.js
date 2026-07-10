const transactions = getTransactions();

// Read the currently active theme's colors from theme.css variables,
// so charts match dark or light mode automatically depending on what
// theme-init.js has already applied to <body> before this script runs.
const themeStyles = getComputedStyle(document.body);
const chartTextColor = themeStyles.getPropertyValue("--secondary-text").trim();
const gridColor = themeStyles.getPropertyValue("--card-border").trim();
const emptyStateColor = themeStyles.getPropertyValue("--secondary-text").trim();

if (transactions.length === 0) {
  document.querySelectorAll(".chart-container").forEach((container) => {
    container.innerHTML =
      `<div style='width:100%;height:100%;display:flex;justify-content:center;align-items:center;color:${emptyStateColor};font-size:18px;'>No transaction data available</div>`;
  });
} else {
  createBalanceChart();
  createIncomeExpenseChart();
  createExpenseCategoryChart();
  createIncomeCategoryChart();
}

function createBalanceChart() {
  let balance = 0;

  const labels = [];
  const balanceData = [];

  transactions.forEach((transaction) => {
    balance +=
      transaction.type === "income"
        ? transaction.amount
        : -transaction.amount;

    labels.push(formatDate(transaction.date));
    balanceData.push(balance);
  });

  new Chart(document.getElementById("balance-chart"), {
    type: "line",

    data: {
      labels: labels,

      datasets: [
        {
          label: "Balance",

          data: balanceData,

          borderColor: "#63f3b0",

          backgroundColor: "rgba(99,243,176,0.15)",

          fill: true,

          tension: 0.35,

          borderWidth: 3,

          pointRadius: 4,

          pointBackgroundColor: "#63f3b0",
        },
      ],
    },

    options: getLineOptions(),
  });
}

function createIncomeExpenseChart() {
  let income = 0;
  let expense = 0;

  const labels = [];
  const incomeData = [];
  const expenseData = [];

  transactions.forEach((transaction) => {
    if (transaction.type === "income") {
      income += transaction.amount;
    } else {
      expense += transaction.amount;
    }

    labels.push(formatDate(transaction.date));

    incomeData.push(income);
    expenseData.push(expense);
  });

  new Chart(document.getElementById("income-expense-chart"), {
    type: "line",

    data: {
      labels: labels,

      datasets: [
        {
          label: "Income",

          data: incomeData,

          borderColor: "#58d5ff",

          backgroundColor: "rgba(88,213,255,0.12)",

          borderWidth: 3,

          pointRadius: 4,

          tension: 0.35,
        },

        {
          label: "Expense",

          data: expenseData,

          borderColor: "#ff7b7b",

          backgroundColor: "rgba(255,123,123,0.12)",

          borderWidth: 3,

          pointRadius: 4,

          tension: 0.35,
        },
      ],
    },

    options: getLineOptions(),
  });
}

function createExpenseCategoryChart() {
  const expenseCategories = {};

  transactions.forEach((transaction) => {
    if (transaction.type !== "expense") return;

    if (!expenseCategories[transaction.category]) {
      expenseCategories[transaction.category] = 0;
    }

    expenseCategories[transaction.category] += transaction.amount;
  });

  new Chart(document.getElementById("expense-category-chart"), {
    type: "doughnut",

    data: {
      labels: Object.keys(expenseCategories),

      datasets: [
        {
          data: Object.values(expenseCategories),

          backgroundColor: chartColors(),

          borderWidth: 0,
        },
      ],
    },

    options: getPieOptions(),
  });
}

function createIncomeCategoryChart() {
  const incomeCategories = {};

  transactions.forEach((transaction) => {
    if (transaction.type !== "income") return;

    if (!incomeCategories[transaction.category]) {
      incomeCategories[transaction.category] = 0;
    }

    incomeCategories[transaction.category] += transaction.amount;
  });

  new Chart(document.getElementById("income-category-chart"), {
    type: "doughnut",

    data: {
      labels: Object.keys(incomeCategories),

      datasets: [
        {
          data: Object.values(incomeCategories),

          backgroundColor: chartColors(),

          borderWidth: 0,
        },
      ],
    },

    options: getPieOptions(),
  });
}

function chartColors() {
  return [
    "#63f3b0",
    "#58d5ff",
    "#ff7b7b",
    "#ffb347",
    "#9d7dff",
    "#ffe66d",
    "#4cd97b",
    "#00c2ff",
    "#ff5c8a",
    "#26de81",
  ];
}

function getLineOptions() {
  return {
    responsive: true,

    maintainAspectRatio: false,

    plugins: {
      legend: {
        labels: {
          color: chartTextColor,
        },
      },
    },

    scales: {
      x: {
        ticks: {
          color: chartTextColor,
        },

        grid: {
          color: gridColor,
        },
      },

      y: {
        ticks: {
          color: chartTextColor,
        },

        grid: {
          color: gridColor,
        },
      },
    },
  };
}

function getPieOptions() {
  return {
    responsive: true,

    maintainAspectRatio: false,

    cutout: "60%",

    plugins: {
      legend: {
        position: "right",

        labels: {
          color: chartTextColor,
          padding: 15,
        },
      },
    },
  };
}

function formatDate(dateString) {
  const date = new Date(dateString);

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
}