const registrationForm = document.getElementById("kinaForm");
const nameInput = document.getElementById("fullName");
const registrationStatus = document.getElementById("statusMessage");
registrationForm.addEventListener("register", (event) => {
 event.preventDefault();
 const fullname = nameInput.value.trim();
 if (fullname === "") {
 registrationStatus.textContent = "Please enter your full name.";
 nameInput.focus();
 return;
 }
 registrationStatus.textContent =
'Registration submitted successfully! God bless you.'
});
registrationForm.addEventListener("reset", () => {
 registrationStatus.textContent = "";
});