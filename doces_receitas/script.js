const botao = document.querySelector("#formPesquisa button");
const campo = document.getElementById("campoPesquisa");
const nome = document.getElementById("nomeReceita");
const lista = document.getElementById("ingredientes");
const preparo = document.getElementById("preparo");
const imagem = document.getElementById("imagemReceita");

botao.onclick = function() {
    const pesquisa = campo.value;

    if (pesquisa == "") {
        alert("Digite o nome da receita.");
        return;
    }

    

    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=" + pesquisa)
        .then(function(resposta) {
            return resposta.json();
        })
        .then(function(dados) {
            if (dados.meals == null) {
                nome.textContent = "Receita não encontrada";
                return;
            }

            const receita = dados.meals[0];
            nome.textContent = receita.strMeal;
            preparo.textContent = receita.strInstructions;
            imagem.src = receita.strMealThumb;

            for (let i = 1; i <= 20; i++) {
                const ingrediente = receita["strIngredient" + i];
                const medida = receita["strMeasure" + i];

                if (ingrediente != "" && ingrediente != null) {
                    lista.innerHTML += "<li>" + medida + " " + ingrediente + "</li>";
                }
            }
        });
};
