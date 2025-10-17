let form = document.getElementById("signup");

form.addEventListener('submit',(event)=>{
event.preventDefault()
let a = document.getElementById('name').value
let b = document.getElementById('email').value
let c = document.getElementById('country').value
let d = document.getElementById('phone').value
let e = document.getElementById('password').value

let objects = {
    name : a,
    emial : b,
    country : c,
    phone : d,
    password : e

}

console.log(objects)


})