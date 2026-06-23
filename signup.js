function myFunction(event) {
  let isValid = true;
  const email = document.getElementById("email");
  email.style.marginTop = "5px";
  const emailError = document.getElementById("email-error");
  const emailid = email.value;
  if(emailid.includes('@') && emailid.includes('.') && emailid.length > 3){
     emailError.style.display = "none";
  } 
  else{
      emailError.style.display = "block";
      emailError.textContent = "Please enter a valid email address.";
      emailError.style.color = "red";
      emailError.style.fontSize = "12px";
      emailError.style.marginTop = "2px";
      isValid = false;
  }

  const password = document.getElementById("password");
  const passwordError = document.getElementById("password-error");
  if(password.value.length < 8){
      passwordError.style.display = "block";
      passwordError.textContent = "Password must be at least 8 characters long.";
      passwordError.style.color = "red";
      passwordError.style.fontSize = "12px";
      passwordError.style.marginTop = "2px";
      isValid = false;
  }
  else{
    passwordError.style.display = "none";
  }

  const confirm = document.getElementById("Confirmation");
  
  if(isValid){
    confirm.textContent = "All good to go!";
    confirm.style.color = "green";
    confirm.style.display = "block";
    confirm.style.fontSize = "20px";
    confirm.style.marginTop = "4px";
    document.getElementById("submitModal").showModal(); // Open your <dialog>
    return false;
  }
  else{
        event.preventDefault();
  }
}


function submitform(){
  alert("Successful signup!");
  document.querySelector("form").submit();
}