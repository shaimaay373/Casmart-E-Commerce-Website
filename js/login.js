const wrapper = document.querySelector('.wrapper');
const loginLink = document.querySelector('.login-link');
const registerLink = document.querySelector('.register-link');
const btnPopup = document.querySelector('.btnLogin-popup');
const iconClose = document.querySelector('.icon-close');
document.addEventListener("DOMContentLoaded", () => {
    // Login form validation
    const loginForm = document.querySelector(".form-box.login form");
    const loginEmail = document.getElementById("uemail");
    const loginPassword = document.querySelector("#upass");
    
    loginForm.addEventListener("submit", (event) => {
      let isValid = true;
  
      
      if (!validateEmail(loginEmail.value)) {
        showError(loginEmail, "Please enter a valid email address.");
        isValid = false;
      } else {
        clearError(loginEmail);
      }
  
      
      if (loginPassword.value.length < 6) {
        showError(loginPassword, "Password must be at least 6 characters.");
        isValid = false;
      } else {
        clearError(loginPassword);
      }
  
      if (!isValid) event.preventDefault();
    });
  
    
    const registerForm = document.querySelector(".form-box.register form");
    const registerUsername = document.getElementById("reg-uname");
    const registerEmail = document.getElementById("reg-uemail");
    const registerPassword = registerForm.querySelector("#reg-upass");
  
    registerForm.addEventListener("submit", (event) => {
      let isValid = true;
  
      
      if (registerUsername.value.length < 3) {
        showError(registerUsername, "Username must be at least 3 characters.");
        isValid = false;
      } else {
        clearError(registerUsername);
      }
  
      // Email validation
      if (!validateEmail(registerEmail.value)) {
        showError(registerEmail, "Please enter a valid email address.");
        isValid = false;
      } else {
        clearError(registerEmail);
      }
  
      
      // if (registerPassword.value.length < 8) {
      //   showError(registerPassword, "Password must be at least 8 characters and include uppercase, lowercase, and a number.");
      //   isValid = false;
      // } else if (!isStrongPassword(registerPassword.value)) {
      //   showError(registerPassword, "Password must include uppercase, lowercase, and a number.");
      //   isValid = false;
      // } else {
      //   clearError(registerPassword);
      // }
  
      if (!isValid) event.preventDefault();
    });
    registerForm.addEventListener("submit", (event) => {
        let isValid = true;
      
       
        const roleRadios = document.querySelectorAll('input[name="user-role"]');
        let selectedRole = "";
      
        roleRadios.forEach((radio) => {
          if (radio.checked) {
            selectedRole = radio.value;
          }
        });
      
       
        if (registerUsername.value.length < 3) {
          showError(registerUsername, "Username must be at least 3 characters.");
          isValid = false;
        } else {
          clearError(registerUsername);
        }
      
        if (!validateEmail(registerEmail.value)) {
          showError(registerEmail, "Please enter a valid email address.");
          isValid = false;
        } else {
          clearError(registerEmail);
        }
      
        if (registerPassword.value.length < 8) {
          showError(registerPassword, "Password must be at least 8 characters.");
          isValid = false;
        } else if (!isStrongPassword(registerPassword.value)) {
          showError(registerPassword, "Password must include uppercase, lowercase, and a number.");
          isValid = false;
        } else {
          clearError(registerPassword);
        }
      
      
        if (isValid) {
          event.preventDefault(); 
          if (selectedRole === "admin") {
            window.location.href = "admin.html"; 
          } else if (selectedRole === "user") {
            window.location.href = "index.html"; 
          } else {
            alert("Please select a role (Admin or User).");
          }
        } else {
          event.preventDefault(); 
        }
      });
      
    
    function validateEmail(email) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailPattern.test(email);
    }
  
    function isStrongPassword(password) {
      const strongPasswordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
      return strongPasswordPattern.test(password);
    }
  
    function showError(input, message) {
      const errorElement = input.nextElementSibling;
      if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.color = "red";
        errorElement.style.fontSize = "10px";
      }
    }
  
    function clearError(input) {
      const errorElement = input.nextElementSibling;
      if (errorElement) {
        errorElement.textContent = "";
      }
    }
  });
  registerLink.addEventListener('click',()=>{
    wrapper.classList.add('active');
});

loginLink.addEventListener('click',()=>{
    wrapper.classList.remove('active');
});
btnPopup.addEventListener('click',()=>{
    wrapper.classList.add('active-popup');
});
iconClose.addEventListener('click',()=>{
    wrapper.classList.remove('active-popup');
});