localStorage.getItem('expenseList');

const expenseForm = document.getElementById('expense-form');
const expenseList = JSON.parse(localStorage.getItem('expenseList')) || [];

displayExpenses(); // Show expenses from localStorage on page load

expenseForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const expenseName = document.getElementById('expense-name').value.trim();
    const expenseAmount = document.getElementById('expense-amount').value.trim();
    const expenseCategory = document.getElementById('expense-category').value.trim();

    // Error message elements
    const errorName = document.getElementById('error-expense-name');
    const errorAmount = document.getElementById('error-expense-amount');
    const errorCategory = document.getElementById('error-expense-category');

    let hasError = false;

    // Reset all error messages
    errorName.textContent = '';
    errorName.style.display = 'none';
    errorAmount.textContent = '';
    errorAmount.style.display = 'none';
    errorCategory.textContent = '';
    errorCategory.style.display = 'none';

    if (!expenseName) {
        errorName.textContent = "Please fill the expense name.";
        errorName.style.display = 'block';
        errorName.style.marginBottom = '15px';
        hasError = true;
    }
    if (!expenseAmount) {
        errorAmount.textContent = "Please fill the expense amount.";
        errorAmount.style.display = 'block';
        errorAmount.style.marginBottom = '15px';
        hasError = true;
    }
    if (!expenseCategory) {
        errorCategory.textContent = "Please select the expense category.";
        errorCategory.style.display = 'block';
        errorCategory.style.marginBottom = '15px';
        hasError = true;
    }

    if (hasError) {
        return;
    }

    const expense = {
        name: expenseName,
        amount: expenseAmount,
        category: expenseCategory
    }

    expenseList.push(expense);
    localStorage.setItem('expenseList', JSON.stringify(expenseList));
    expenseForm.reset();
    displayExpenses();
});

function displayExpenses(){
    const expenseListItems = document.getElementById('expense-list-items');
    expenseListItems.innerHTML = '';

    expenseList.forEach((expense, index) => {
    expenseListItems.innerHTML += `
    <tr>
        <td>${expense.name}</td>
        <td>${expense.amount}</td>
        <td>${expense.category}</td>
    </tr>
    `;

})
}
