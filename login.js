document.getElementById("formc").addEventListener("submit", function (event) {
  event.preventDefault();

  const username = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();

  const usernameError = document.getElementById("nameerror");
  const emailError = document.getElementById("emailerror");

  usernameError.textContent = "";
  emailError.textContent = "";

  let isValid = true;

  if (username === "") {
    usernameError.textContent = "Name is required";
    isValid = false;
  }

  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (email === "") {
    emailError.textContent = "Email is required";
    isValid = false;
  } else if (!emailPattern.test(email)) {
    emailError.textContent = "Invalid email format";
    isValid = false;
  }


  if (!isValid) return;

  const data = {
    name: username,
    email: email,
  };

emailjs
    .send("service_qj0sh08", "template_yhmkdzr", data)
    .then(() => {
      alert("You have successfully logged in !! Happy Shopping");
      document.getElementById("formc").reset();
      window.location.replace("project.html");
    })
    .catch((error) => {
      alert("Failed to send: " + error.text);
    });
});








