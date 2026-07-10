// =========================================
// MONTHLY BUDGET
// =========================================

const budgetInput = document.getElementById("budget-input");
const saveBudgetBtn = document.getElementById("save-budget-btn");
const currentBudget = document.getElementById("current-budget-value");

function loadBudget() {
  const savedBudget = localStorage.getItem("monthlyBudget");

  // Always start with an empty input
  budgetInput.value = "";

  if (savedBudget !== null) {
    currentBudget.textContent = `₹${savedBudget}`;
  } else {
    currentBudget.textContent = "Not Set";
  }
}

saveBudgetBtn.addEventListener("click", () => {
  const budget = budgetInput.value.trim();

  if (budget === "" || Number(budget) <= 0) {
    showError("Invalid Budget", "Please enter a valid monthly budget.");
    return;
  }

  localStorage.setItem("monthlyBudget", budget);

  currentBudget.textContent = `₹${budget}`;

  budgetInput.value = "";

  showAlert("Success", "Monthly budget saved successfully.");
});

// =========================================
// THEME TOGGLE
// =========================================

const themeToggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
  themeToggle.checked = false;
} else {
  themeToggle.checked = true;
}

themeToggle.addEventListener("change", () => {
  if (themeToggle.checked) {
    document.body.classList.remove("light-theme");
    localStorage.setItem("theme", "dark");
  } else {
    document.body.classList.add("light-theme");
    localStorage.setItem("theme", "light");
  }
});

// =========================================
// RESET DATA
// =========================================

const resetBtn = document.getElementById("reset-data-btn");

resetBtn.addEventListener("click", () => {
  showConfirm(
    "Reset Data",
    "This action will permanently delete all saved financial data.",
    () => {
      const theme = localStorage.getItem("theme");

      localStorage.clear();

      if (theme) {
        localStorage.setItem("theme", theme);
      }

      showAlert("Completed", "All data has been deleted.");

      setTimeout(() => {
        location.reload();
      }, 1200);
    },
  );
});

// =========================================
// INITIALIZE
// =========================================

loadBudget();
