
const formulario = document.getElementById("formReceita");
const lista = document.getElementById("listaReceitas");

// Carrega as receitas salvas
let receitas = [];

try {
    receitas = JSON.parse(localStorage.getItem("receitas")) || [];
} catch (erro) {
    receitas = [];
}

// Mostra as receitas na tela
function mostrarReceitas() {

    lista.innerHTML = "";

    if (receitas.length === 0) {

        lista.innerHTML = `
            <p class="sem-receitas">
                Você não tem receitas cadastradas,
                deseja criar uma?
                <a href="#formReceita">Criar receita</a>
            </p>
        `;

        return;
    }

    receitas.forEach(function(receita, indice) {

        const card = document.createElement("div");
        card.className = "card-receita";

        const titulo = document.createElement("h3");
        titulo.textContent = receita.nome;
        card.appendChild(titulo);

        // Mostra a imagem, caso exista
        if (receita.imagem) {

            const foto = document.createElement("img");
            foto.src = receita.imagem;
            foto.alt = receita.nome;

            card.appendChild(foto);
        }

        const tituloIngredientes = document.createElement("h4");
        tituloIngredientes.textContent = "Ingredientes";

        const ingredientes = document.createElement("p");
        ingredientes.textContent = receita.ingredientes;

        const tituloPreparo = document.createElement("h4");
        tituloPreparo.textContent = "Modo de preparo";

        const preparo = document.createElement("p");
        preparo.textContent = receita.preparo;

        card.appendChild(tituloIngredientes);
        card.appendChild(ingredientes);
        card.appendChild(tituloPreparo);
        card.appendChild(preparo);

        // Botão para excluir receita
        const botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "Excluir receita";

        botaoExcluir.addEventListener("click", function() {

            receitas.splice(indice, 1);

            localStorage.setItem("receitas", JSON.stringify(receitas));

            mostrarReceitas();

        });

        card.appendChild(botaoExcluir);

        lista.appendChild(card);

    });

}

// Cadastra uma nova receita
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const ingredientes = document.getElementById("ingredientes").value.trim();
    const preparo = document.getElementById("preparo").value.trim();
    const arquivo = document.getElementById("imagem").files[0];

    if (!nome || !ingredientes || !preparo) {
        alert("Preencha todos os campos!");
        return;
    }

    const receita = {
        nome: nome,
        ingredientes: ingredientes,
        preparo: preparo,
        imagem: ""
    };

    // Salva a receita
    function salvarReceita() {

        try {

            const novasReceitas = [...receitas, receita];

            localStorage.setItem("receitas", JSON.stringify(novasReceitas));

            receitas = novasReceitas;

            mostrarReceitas();

            formulario.reset();

            alert("Receita cadastrada com sucesso!");

        } catch (erro) {

            alert("Não foi possível salvar a receita. Tente uma imagem menor.");

            console.error(erro);
        }

    }

    // Verifica se foi selecionada uma imagem
    if (arquivo) {

        if (!arquivo.type.startsWith("image/")) {
            alert("Escolha um arquivo de imagem válido.");
            return;
        }

        const leitor = new FileReader();

        leitor.onload = function() {

            const imagem = new Image();

            imagem.onload = function() {

                const canvas = document.createElement("canvas");

                let largura = imagem.width;
                let altura = imagem.height;

                // Redimensiona imagens muito grandes
                if (largura > 800) {
                    altura = altura * (800 / largura);
                    largura = 800;
                }

                canvas.width = largura;
                canvas.height = altura;

                const contexto = canvas.getContext("2d");

                contexto.drawImage(imagem, 0, 0, largura, altura);

                receita.imagem = canvas.toDataURL("image/jpeg", 0.7);

                salvarReceita();

            };

            imagem.onerror = function() {
                alert("Não foi possível carregar a imagem.");
            };

            imagem.src = leitor.result;

        };

        leitor.onerror = function() {
            alert("Erro ao ler a imagem.");
        };

        leitor.readAsDataURL(arquivo);

    } else {

        salvarReceita();

    }

});

// Mostra as receitas quando a página abre
mostrarReceitas();
