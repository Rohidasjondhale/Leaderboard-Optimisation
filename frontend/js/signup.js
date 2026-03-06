async function signup(e){

    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const obj = {name,email,password};

    const res = await fetch('http://localhost:3000/user/signup',{

        method:'POST',

        headers:{
            'Content-Type':'application/json'
        },

        body: JSON.stringify(obj)

    });

    const data = await res.json();

    alert(data.message);

}
