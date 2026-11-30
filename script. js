
// ---------- Formulario de contacto ----------
const formulario = document.getElementById("contactForm");
const mensajeExito = document.getElementById("message");

if (formulario) {
  formulario.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nombre = formulario.elements["name"].value.trim();
    const email = formulario.elements["email"].value.trim();
    const asunto = formulario.elements["subject"].value.trim();
    const mensaje = formulario.elements["message"].value.trim();
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!nombre || !asunto || !mensaje || !emailValido) {
      alert("Completá todos los campos con un email válido.");
      return;
    }

    try {
      const respuesta = await fetch(formulario.action, {
        method: "POST",
        body: new FormData(formulario),
        headers: { Accept: "application/json" },
      });
      if (!respuesta.ok) {
        throw new Error(`Error de servidor: ${respuesta.status}`);
      }
      formulario.reset();
      mensajeExito.style.display = "block";
    } catch (error) {
      console.error("Error al enviar el formulario:", error);
      alert("No pudimos enviar tu consulta. Intentá más tarde.");
    }
  });
}
