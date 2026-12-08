
const formulario = document.getElementById("formulario");

// EVENTO 1: SUBMIT
if (formulario) {

    formulario.addEventListener("submit", function(event) {

        let nome = document.getElementById("nome").value.trim();
        let email = document.getElementById("email").value.trim();
        let telefone = document.getElementById("telefone").value.trim();
        let curso = document.getElementById("curso").value.trim();
        let data = document.getElementById("data").value;
        let mensagem = document.getElementById("mensagem").value.trim();

        let erros = [];

        // Verificar campos obrigatórios
        if (!nome || !email || !telefone || !curso || !data || !mensagem) {
            erros.push("Todos os campos são obrigatórios.");
        }

        // Validar email
        let formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formatoEmail.test(email)) {
            erros.push("Digite um email válido.");
        }

        // Validar telefone
        if (!/^\d{9}$/.test(telefone)) {
            erros.push("O telefone deve conter 9 dígitos.");
        }

        if (erros.length > 0) {

            event.preventDefault();
            alert(erros.join("\n"));

        } else {

            alert("Formulário preenchido com sucesso!");

        }

    });

}

// EVENTO 2: INPUT
const campoMensagem = document.getElementById("mensagem");
const contador = document.getElementById("contador");

if (campoMensagem && contador) {

    campoMensagem.addEventListener("input", function() {

        contador.textContent =
            campoMensagem.value.length + " caracteres";

    });

}

// EVENTO 3: CLICK
const botaoLimpar = document.getElementById("limpar");

if (botaoLimpar && contador) {

    botaoLimpar.addEventListener("click", function() {

        contador.textContent = "0 caracteres";

        const resultado = document.getElementById("resultado");

        if (resultado) {
            resultado.textContent = "Formulário limpo!";
        }

    });

}
