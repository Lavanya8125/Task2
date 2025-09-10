document.getElementById("contactForm").addEventListener("submit", function(e) {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !message) {
    alert("All fields are required.");
    e.preventDefault();
    return;
  }

  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address.");
    e.preventDefault();
  }
});