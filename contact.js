document.getElementById("formcontact").addEventListener("submit", function (event) {
  event.preventDefault();

  const username = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const number = document.getElementById("number").value.trim();
  const message = document.getElementById("message").value.trim();

  const usernameError = document.getElementById("nameerror");
  const emailError = document.getElementById("emailerror");
  const numberError = document.getElementById("numbererror");

  usernameError.textContent = "";
  emailError.textContent = "";
  numberError.textContent = "";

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

  if (number === "") {
    numberError.textContent = "Phone number is required";
    isValid = false;
  }

  if (!isValid) return;

  const data = {
    name: username,
    email: email,
    number: number,
    message: message,
  };

  emailjs
    .send("service_5sm92zl", "template_2ckgl9v", data)
    .then(() => {
      alert("Thank you! Your message has been sent successfully.");
      document.getElementById("formcontact").reset();
    })
    .catch((error) => {
      alert("Failed to send: " + error.text);
    });
});