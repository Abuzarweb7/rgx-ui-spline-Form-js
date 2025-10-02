// console.log("Hello wowld");

const userName = document.querySelector("#inputName");
const userEmail = document.querySelector("#inputEmail");
const userAge = document.querySelector("#inputAge");
const userPhone = document.querySelector("#inputNumber");
const nameRegex = /^[A-Za-z ]{2,30}$/;
const pkPhoneRegex = /^(?:\+92|0)3[0-9]{9}$/
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ageRegex = /^(1[89]|[2-5][0-9]|60)$/;

function userForm(){
    // console.log("btn clicked");
    if(!nameRegex.test(userName.value)){
        Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Plzz correct your name!",
  footer: '<a href="#">Why do I have this issue?</a>'
});
    }
    else if(!emailRegex.test(userEmail.value)){
        Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Please enter a valid email address !",
  footer: '<a href="#">Why do I have this issue?</a>'
});
    }
    else if(!ageRegex.test(userAge.value)){
        Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "You must be at least 18 years old!",
  footer: '<a href="#">Why do I have this issue?</a>'
});
    }
    else if(!pkPhoneRegex.test(userPhone.value)){
        Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Please enter a valid Pakistani phone number!",
  footer: '<a href="#">Why do I have this issue?</a>'
});
    }
    else{
        Swal.fire({
  title: "Good job!",
  text: "You foam is sumbit Succesfully!",
  icon: "success"
});
    }
   
    
}
