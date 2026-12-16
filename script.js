// ===== Saudação conforme o horário =====
const hora = new Date().getHours();
let saudacao;

if (hora >= 5 && hora < 12) {
    saudacao = "Bom dia!";
} else if (hora >= 12 && hora < 18) {
    saudacao = "Boa tarde!";
} else {
    saudacao = "Boa noite!"; // das 18h até as 4h59
}

document.getElementById("saudacao").textContent = saudacao;

// ===== Tema claro / escuro =====
const botaoTema = document.getElementById("tema-btn");

function aplicarTema(escuro) {
    document.body.classList.toggle("tema-escuro", escuro);
    botaoTema.setAttribute("aria-pressed", String(escuro));
}

// recupera a escolha anterior (se o navegador permitir)
try {
    aplicarTema(localStorage.getItem("tema") === "escuro");
} catch (erro) {
    // sem localStorage: segue com o tema claro
}

botaoTema.addEventListener("click", () => {
    const escuro = !document.body.classList.contains("tema-escuro");
    aplicarTema(escuro);

    try {
        localStorage.setItem("tema", escuro ? "escuro" : "claro");
    } catch (erro) {
        // ignora
    }
});