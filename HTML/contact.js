document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();
  let status = document.getElementById("status");

  if (name === "" || email === "" || message === "") {
    status.style.color = "red";
    status.textContent = "❌ Please fill in all fields.";
    return;
  }

  status.style.color = "green";
  status.textContent = "✅ Your message has been sent successfully!";

  document.getElementById("contactForm").reset();
});
