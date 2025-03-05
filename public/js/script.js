(() => {
    'use strict'
  
    const forms = document.querySelectorAll('.needs-validation')
  
    Array.from(forms).forEach(form => {
      form.addEventListener('submit', event => {
        if (!form.checkValidity()) {
          event.preventDefault()
          event.stopPropagation()
        }
  
        form.classList.add('was-validated')
      }, false)
    })
  })();

 
document.addEventListener("DOMContentLoaded", function () {
  // Selecting elements for login and signup forms
  const usernameField = document.getElementById("username");
  const emailField = document.getElementById("email"); // Only exists in signup form
  const passwordField = document.getElementById("password");
  const form = document.querySelector("form"); // Selects any form on the page

  if (usernameField) {
      usernameField.addEventListener("keydown", function (event) {
          if (event.key === "Enter") {
              event.preventDefault();
              if (emailField) {
                  emailField.focus(); // In signup form, move to email field
              } else {
                  passwordField.focus(); // In login form, move to password field
              }
          }
      });
  }

  // If email exists (only in signup), move to password on Enter
  if (emailField) {
      emailField.addEventListener("keydown", function (event) {
          if (event.key === "Enter") {
              event.preventDefault();
              passwordField.focus();
          }
      });
  }

  // If password exists, submit form on Enter
  if (passwordField) {
      passwordField.addEventListener("keydown", function (event) {
          if (event.key === "Enter") {
              event.preventDefault();
              form.submit();
          }
      });
  }

  // Password toggle feature
  const togglePassword = document.getElementById("toggle-password");
  const eyeIcon = document.getElementById("eye-icon");

  if (togglePassword && eyeIcon) {
      togglePassword.addEventListener("click", function () {
          const type = passwordField.type === "password" ? "text" : "password";
          passwordField.type = type;
          eyeIcon.classList.toggle("bi-eye");
          eyeIcon.classList.toggle("bi-eye-slash");
      });
  }
});

  