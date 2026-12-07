const registrationForm = document.getElementById("regForm");
const nameInput = document.getElementById("name");
const registrationStatus = document.getElementById("registrationStatus");
registrationForm.addEventListener("submit", (event) => {
 event.preventDefault();
 const fullname = nameInput.value.trim();
 if (fullname === "") {
 registrationStatus.textContent = "Please enter your full name.";
 nameInput.focus();
 return;
 }
 registrationStatus.textContent =
 `Thank you, ${fullname}. Your form passed the demo validation.`;
});
registrationForm.addEventListener("reset", () => {
 registrationStatus.textContent = "";
});