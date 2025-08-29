// Digital Clock
function updateClock() {
  const clock = document.getElementById("clock");
  if (clock) { // only run if element exists
    const now = new Date();
    clock.innerText = now.toLocaleTimeString();
  }
}
setInterval(updateClock, 1000);

// Form Validation with Success & Error Messages
function validateForm() {
  const input = document.getElementById("username");
  const error = document.getElementById("error");

  if (input && error) {
    if (input.value.trim() === "") {
      // Show error message in red if empty
      error.style.color = "red";
      error.innerText = "Name is required!";
      return false; // Stop form submission
    } else {
      // Show success message in green if input is valid
      error.style.color = "green";
      error.innerText = "Form submitted successfully!";
      return false; // keep return false to prevent page reload (no backend)
    }
  }
  return false;
}

// Background Changer
function changeTheme() {
  if (document.body.style.backgroundColor === "white") {
    document.body.style.backgroundColor = "#16161a"; 
  } else {
    document.body.style.backgroundColor = "white";
  }
}