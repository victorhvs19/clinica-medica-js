// $(document).ready() garante que o código só rode
// depois que a página HTML (o DOM) estiver completamente carregada.
$(document).ready(function() {

    // 1. VERIFICA SE ESTAMOS NA PÁGINA DE LOGIN
    //    Isso previne erros em outras páginas (como index.html)
    //    que não possuem o formulário '#formLogin'.
    if ($('#formLogin').length > 0) {
        
        // 2. CAPTURA O ENVIO DO FORMULÁRIO
        $('#formLogin').submit(function(event) {
            
            // 3. PREVINE O RECARREGAMENTO DA PÁGINA
            //    Vamos fazer a validação com JavaScript
            event.preventDefault(); 
            
            console.log("Formulário capturado!"); // Para teste no console

            // 4. CAPTURA OS VALORES DOS CAMPOS
            //    Usamos .val() do jQuery para pegar o texto dos inputs
            var usuario = $('#usuario').val();
            var senha = $('#senha').val();

            // 5. LÓGICA DE VALIDAÇÃO
            
            if (usuario === "admin" && senha === "1234") {
                
                alert("Login realizado com sucesso! Redirecionando...");
                
                // 6. REDIRECIONA PARA O DASHBOARD
                window.location.href = "dashboard.html";

            } else {
                
                alert("Usuário ou senha incorretos. Tente novamente.");
            }
        });
    }

});