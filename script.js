document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const formMessage = document.getElementById("formMessage");

  if (name === "" || email === "" || message === "") {
    formMessage.textContent = "Semua bidang wajib diisi!";
    formMessage.style.color = "red";
    return;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    formMessage.textContent = "Email tidak valid!";
    formMessage.style.color = "red";
    return;
  }

  formMessage.textContent = "Pesan berhasil dikirim!";
  formMessage.style.color = "green";

  // Reset form
  document.getElementById("contactForm").reset();
});
