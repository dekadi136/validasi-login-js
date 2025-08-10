const form = document.getElementById("form");

const showError = function (field, errorText) {
  field.classList.add("border-danger");
  const errorTextElement = document.createElement("p");
  errorTextElement.classList.add("text-danger");
  errorTextElement.innerText = errorText;

  field.closest(".form-group").appendChild(errorTextElement);
  //   console.log(errorText);
};

const handleSubmit = function (event) {
  //   console.log(errorText);
  event.preventDefault();
  const fullNameInput = document.getElementById("full-name");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const birtDateInput = document.getElementById("birth-date");

  const fullName = fullNameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  const birtDate = birtDateInput.value;

  const emailPattern =
    /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  document
    .querySelectorAll(".form-group .border-danger")
    .forEach((field) => field.classList.remove("border-danger"));

  document
    .querySelectorAll("form .border-danger")
    .forEach((field) => field.classList.remove("border-danger"));

  document
    .querySelectorAll(".text-danger")
    .forEach((errorText) => (errorText.innerText = ""));

  if (fullName === "") {
    showError(fullNameInput, "Masukan nama anda dengan benar");
  }
  if (!emailPattern.test(email)) {
    showError(emailInput, "Masukan email anda dengan benar");
  }
  if (password === "") {
    showError(passwordInput, "Masukan password anda dengan benar");
  }
  if (birtDate === "") {
    showError(birtDateInput, "Masukan umur anda dengan benar");
  }

  const errorInputs = document.querySelectorAll(".form-group .border-danger");
  if (errorInputs.length > 0) return;

  form.submit();
};

form.addEventListener("submit", handleSubmit);
