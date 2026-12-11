// Contact form check
// GitHub Pages can't send email, so if everything looks good
// it opens the visitor's email app with the message filled in.

const form = document.getElementById("contact-form");
const thanks = document.getElementById("success-message");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const reason = document.getElementById("reason").value;
  const message = document.getElementById("message").value.trim();

  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const reasonError = document.getElementById("reason-error");
  const messageError = document.getElementById("message-error");

  // reset everything first
  nameError.textContent = "";
  emailError.textContent = "";
  reasonError.textContent = "";
  messageError.textContent = "";
  thanks.textContent = "";
  thanks.classList.remove("success");

  let ok = true;

  if (name == "") {
    nameError.textContent = "Please enter your name.";
    ok = false;
  }

  // basic check: needs an @ and a . after it
  if (email.indexOf("@") < 1 || email.lastIndexOf(".") < email.indexOf("@")) {
    emailError.textContent = "Please enter a valid email address.";
    ok = false;
  }

  if (reason == "") {
    reasonError.textContent = "Please choose a reason.";
    ok = false;
  }

  if (message.length < 20) {
    messageError.textContent = "Please write at least 20 characters.";
    ok = false;
  }

  if (ok) {
    const subject = "Portfolio contact: " + reason;
    const body = message + "\n\nFrom: " + name + " (" + email + ")";
    window.location.href = "mailto:foxgeospace@gmail.com?subject=" +
      encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

    thanks.textContent = "Thanks! Your email app should open with your message.";
    thanks.classList.add("success");
    form.reset();
  }
});
