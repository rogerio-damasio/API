$(document).ready(function () {
    carregarPiada();
});

function carregarPiada() {

    $.ajax({
        url: "https://official-joke-api.appspot.com/random_joke",
        type: "GET",

        success: function (data) {

            // dados da API
            let setup = data.setup;
            let punchline = data.punchline;
            let id = data.id;

            // jogar no HTML
            $("#setup").text(setup);
            $("#punchline").text(punchline);
            $("#id").val(id);
        },

        error: function () {
            alert("Erro ao carregar piada 😢");
        }
    });

}