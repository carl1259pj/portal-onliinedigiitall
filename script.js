document.addEventListener("DOMContentLoaded", function () {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const interest = document.getElementById("interest").value;
      const message = document.getElementById("message").value.trim();
      const subject = encodeURIComponent("Contato pelo site - " + interest);
      const body = encodeURIComponent("Nome: " + name + "\nE-mail: " + email + "\nAssunto: " + interest + "\n\nMensagem:\n" + message);
      const feedback = document.getElementById("formFeedback");
      feedback.textContent = "Abrindo seu aplicativo de e-mail. Revise a mensagem antes de enviá-la.";
      window.location.href = "mailto:carlos@rmfernandes.com?subject=" + subject + "&body=" + body;
    });
  }
});