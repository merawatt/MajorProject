document.addEventListener("DOMContentLoaded", function () {
   
  
    const form = document.querySelector("form");
    const usernameField = document.getElementById("username");
    const passwordField = document.getElementById("password");
    const emailField = document.getElementById("email");
  
    if (!form || !usernameField || !passwordField) {
     
      return;
    }


  
    // When Enter is pressed in the username field, move focus to appropriate next field
    usernameField.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
      
        if (emailField) {
          // If email field exists (signup form), focus it
      
          emailField.focus();
        } else {
          // If no email field (login form), focus password field
       
          passwordField.focus();
        }
      }
    });
    
    // When Enter is pressed in the email field, move focus to password field
    if (emailField) {
      emailField.addEventListener("keypress", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
       
          passwordField.focus();
        }
      });
    }
  
    // When Enter is pressed in the password field, trigger form submission
    passwordField.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
      
        
        // Get form data for debugging
        const formData = new FormData(form);
       
        for (let [key, value] of formData.entries()) {
    
        }
        
        // Check if form is valid before submitting
        if (form.checkValidity()) {
      
          form.submit();
        } else {
      
          // Trigger validation display
          form.classList.add('was-validated');
        }
      }
    });

    // Add form submit event listener for debugging
    form.addEventListener("submit", function(e) {
    
      
      // Get all form data
      const formData = new FormData(e.target);
   
      for (let [key, value] of formData.entries()) {
       
      }
    });
    
    // Handle password visibility toggle
    const togglePassword = document.getElementById("toggle-password");
    const eyeIcon = document.getElementById("eye-icon");
    
    if (togglePassword && eyeIcon) {
      togglePassword.addEventListener("click", function () {
        const type = passwordField.getAttribute("type") === "password" ? "text" : "password";
        passwordField.setAttribute("type", type);
        
        // Toggle the eye icon
        if (type === "text") {
          eyeIcon.classList.remove("bi-eye-slash");
          eyeIcon.classList.add("bi-eye");
        } else {
          eyeIcon.classList.remove("bi-eye");
          eyeIcon.classList.add("bi-eye-slash");
        }
      });
    }
  });
  