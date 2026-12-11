const scriptURL = "https://script.google.com/macros/s/AKfycbywYUpGbG84JJIdV4vMnFKIFr7E0AaCpPEOXiJNEcR2kxE2eK2eeXDSrfoxe9XMrhfc/exec";
    const form = document.getElementById("kinaForm");
    const statusMessage = document.getElementById("statusMessage");
    const submitBtn = document.getElementById("submitBtn");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      submitBtn.disabled = true;
      statusMessage.style.color = "#333";
      statusMessage.textContent = "Submitting your registration...";

      const formData = new URLSearchParams(new FormData(form));

      fetch(scriptURL, {
        method: "POST",
        mode: "no-cors",
        body: formData
      })
        .then(function() {
            if (statusMessage) {
                statusMessage.style.color = "green";
                statusMessage.style.fontSize = "18px";
                statusMessage.textContent = "Registration submitted successfully! God bless you.";
                statusMessage.scrollIntoView({behavior:"smooth"});
          
        }
        alert("Registration submitted successfully! God bless you.");
          form.reset();
          if (submitBtn) submitBtn.disabled = false;
        })
        .catch((error) => {
          statusMessage.style.color = "red";
          statusMessage.textContent = "Error submitting registration. Please check your internet and try again.";
          submitBtn.disabled = false;
          console.error("Error!", error.message);
        });
    });