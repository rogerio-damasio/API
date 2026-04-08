//Validação simples
//$("#formExemplo").validate();
$(document).ready(function(){

$("#formExemplo").validate({


    rules: {
        txtemail: {
            required: true,
            email: true,
        },
        txtnome: {
             minlength: 5, //entre 2 e 100 caract
            required: true,
        },
        txtidade: {
            min: 18,
            max: 65,
            // ou
            //range: [10, 15] //Realiza a mesma coisa dos anteriores
            required: true,
        },
          txttelefone :{
            required: true,
            minlength: 9,
            maxlength: 9,
        },
                  txtcpf:{
            required: true,
            minlength: 11,
            maxlength: 11,
        },
        txtsenha: {
            required: true,
            min: 6
        },
        txtconfirmar: {
            equalTo: "#txtsenha",
            required: true
            
        },
        txtexperiencia: {
            minlength: 20, //entre 2 e 100 caract
            required: true,
        }
    },
    messages: {
        txtemail: {
            required: "E-mail requerido",
            email: "Formato inválido de email",
        },
        txtnome: {
            required: "Nome requerido",
            minlength: "Exigido 5 caracteres no mínimo",
        },
        txtidade: {
            required: "Idade requerida",
            min: "Valor mínimo: 18",
            max: "Valor máximo: 65",
        },
         txttelefone: {
            required: "Telefone requirido",
            minlength: "Valor mínimo: 9",
            maxlength: "Valor máximo: 9",
        },
               txtcpf: {
            required: "CPF requerida",
            minlength: "Valor mínimo: 11",
            maxlength: "Valor máximo: 11",
        },
        txtsenha: {
            required: "Senha requerida",
            min: "Valor mínimo: 6",
        },
        txtconfirmar: {
            equalTo: "Senha precisa ser igual",
            required: "Senha requerida",
        },
        txtexperiencia: {
            required: "Experiencia requerido",
            minlength: "Exigido 20 caracteres no mínimo",
        },

    }
    
});
$("#txtresultado").ht



});
