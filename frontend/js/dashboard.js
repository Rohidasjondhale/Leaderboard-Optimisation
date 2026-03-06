const token = localStorage.getItem('token');

async function addExpense(event){
event.preventDefault();

const amount = document.getElementById('amount').value;
const description = document.getElementById('description').value;
const category = document.getElementById('category').value;

const res = await fetch('http://localhost:3000/expense/add-expense',{
method:'POST',
headers:{
'Content-Type':'application/json',
'Authorization':token
},
body:JSON.stringify({amount,description,category})
});

const data = await res.json();
showExpense(data);
}

function showExpense(expense){

const parent = document.getElementById('list');

const li = document.createElement('li');

li.innerHTML =
`${expense.amount} - ${expense.description} - ${expense.category}
<button onclick="deleteExpense(${expense.id})">Delete</button>`;

parent.appendChild(li);

}

async function getExpenses(){

const res = await fetch('http://localhost:3000/expense/get-expense',{
headers:{
'Authorization':token
}
});

const data = await res.json();

data.expenses.forEach(expense=>{
showExpense(expense);
});

}

async function showLeaderboard(){

const res = await fetch('http://localhost:3000/premium/showleaderboard',{
headers:{
'Authorization':token
}
});

const data = await res.json();

const parent = document.getElementById('leaderboard');

parent.innerHTML = "";

data.forEach(user=>{

const li = document.createElement('li');

li.textContent = `Name - ${user.name} Total Expense - ${user.total_cost}`;

parent.appendChild(li);

});

}

async function deleteExpense(id){

await fetch(`http://localhost:3000/expense/delete-expense/${id}`,{
method:'DELETE',
headers:{
'Authorization': token
}
});

location.reload();

}

const leaderboardBtn = document.getElementById('leaderboardBtn');

leaderboardBtn.addEventListener('click', showLeaderboard);

window.onload = getExpenses;