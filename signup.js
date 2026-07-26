var signup = document.getElementById("signup")
var email = document.getElementById("email")
var password = document.getElementById("password")

signup.addEventListener("click", async function(){
    console.log(email.value,password.value)

    await firebase.auth().createUserWithEmailAndPassword(email.value,password.value)
    .then((result)=>{
        console.log(result.user.uid)
        alert("sign-Up Successfully")
        setTimeout(() => {
            window.location.href='login.html'
            
        },2000);
    })
    .catch((error)=>{
        alert(error)
    })
})