let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const list = document.getElementById("list");
const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");

function addTransaction() {
    const title = document.getElementById("title").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;

    if (!title || amount <= 0) return;

    const transaction = {
        id: Date.now(),
        title,
        amount,
        type
    };

    transactions.push(transaction);
    updateLocalStorage();
    render();
    clearInputs();
}

function render() {
    list.innerHTML = "";

    let income = 0;
    let expense = 0;

    transactions.forEach(t => {
        const li = document.createElement("li");
        li.classList.add(t.type);

        li.innerHTML = `
            ${t.title} <span>₹${t.amount}</span>
            <button onclick="deleteTransaction(${t.id})">❌</button>
        `;

        list.appendChild(li);

        t.type === "income" ? income += t.amount : expense += t.amount;
    });

    incomeEl.innerText = income;
    expenseEl.innerText = expense;
    balanceEl.innerText = income - expense;
}

function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    updateLocalStorage();
    render();
}

function updateLocalStorage() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function clearInputs() {
    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";
}

render();
