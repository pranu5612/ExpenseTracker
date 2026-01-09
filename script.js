let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let chart;

const form = document.getElementById("expenseForm");
const list = document.getElementById("expenseList");
const totalEl = document.getElementById("total");
const highestEl = document.getElementById("highest");
const ctx = document.getElementById("expenseChart");

form.addEventListener("submit", e => {
    e.preventDefault();

    const expense = {
        id: Date.now(),
        title: title.value,
        amount: Number(amount.value),
        category: category.value,
        date: date.value
    };

    expenses.push(expense);
    saveAndRender();
    form.reset();
});

function saveAndRender() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
    renderExpenses();
    updateSummary();
    updateChart();
}

function renderExpenses() {
    list.innerHTML = "";
    expenses.forEach(exp => {
        list.innerHTML += `
            <tr>
                <td>${exp.title}</td>
                <td>₹${exp.amount}</td>
                <td>${exp.category}</td>
                <td>${exp.date}</td>
                <td><span class="delete" onclick="deleteExpense(${exp.id})">Delete</span></td>
            </tr>
        `;
    });
}

function deleteExpense(id) {
    expenses = expenses.filter(exp => exp.id !== id);
    saveAndRender();
}

function updateSummary() {
    let total = 0;
    let categories = {};

    expenses.forEach(exp => {
        total += exp.amount;
        categories[exp.category] = (categories[exp.category] || 0) + exp.amount;
    });

    totalEl.textContent = total;

    let highest = "-";
    let max = 0;
    for (let cat in categories) {
        if (categories[cat] > max) {
            max = categories[cat];
            highest = cat;
        }
    }
    highestEl.textContent = highest;
}

function updateChart() {
    let data = {};

    expenses.forEach(exp => {
        data[exp.category] = (data[exp.category] || 0) + exp.amount;
    });

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: "pie",
        data: {
            labels: Object.keys(data),
            datasets: [{
                data: Object.values(data)
            }]
        }
    });
}

saveAndRender();
