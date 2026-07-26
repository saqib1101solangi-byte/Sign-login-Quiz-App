var login = document.getElementById("login")
var email = document.getElementById("email")
var password = document.getElementById("password")

login.addEventListener("click",async function(){
    await firebase.auth().signInWithEmailAndPassword(email.value,password.value)
    .then((login)=>{
        console.log(login.user.uid)
        alert("login Successfully")
        setTimeout(()=>{
            window.location.replace("index.html")
        },1000)
    })
    .catch((error)=>{
        alert(error)
    })
})