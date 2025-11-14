// Validation du formulaire
document.querySelector("#contactForm").addEventListener("submit", function(e) {
    const email = document.querySelector("#email").value;
    const nom = document.querySelector("#nom").value;
    const message = document.querySelector("#message").value;
  
    if (!email.includes("@") || nom.trim() === "" || message.trim() === "") {
      alert("Veuillez remplir correctement tous les champs !");
      e.preventDefault();
    } else {
      alert("Merci pour votre message, " + nom + " !");
    }
  });
  const inputNom = document.getElementById("nom");

inputNom.addEventListener("input", function() {
  // Remplace tout chiffre par une chaîne vide
  this.value = this.value.replace(/[0-9]/g, "");
});
