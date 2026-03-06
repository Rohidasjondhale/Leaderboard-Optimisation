async function login(event){

event.preventDefault();

const email = document.getElementById("email").value;
const password = document.getElementById("password").value;

const obj = { email, password };

const res = await fetch("http://localhost:3000/user/login",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body: JSON.stringify(obj)

});

const data = await res.json();

alert(data.message);

if(res.status === 200){

// save token if backend sends token
localStorage.setItem("token", data.token);

// redirect to dashboard page
window.location.href = "dashboard.html";

}

}
