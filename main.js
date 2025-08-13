alert("Bem vindo ao cadastro do sistema!");

    var usuario = prompt("Cadastre seu nome completo:");

    var senha, senhaConfirmada;

    do {
        senha = prompt("Digite sua senha: ");
        senhaConfirmada = prompt("Confirme a sua senha: ");

        if (senha !== senhaConfirmada) {
            alert("As senhas não coincidem. Tente novamente.")
        }
    } while (senha !== senhaConfirmada);
    
    alert("Senha cadastrada com sucesso. Por favor, clique em 'OK' para finalizar o cadastro.");
    alert("Cadastro concluido!");



    let login;

do {

    login = prompt("Deseja fazer login na sua conta? s/n");

    if (login === "s") {
    
        let loginUsuario, loginSenha;

    do {
        loginUsuario = prompt("Digite seu usuário: ");
        if (loginUsuario !== usuario) {
            alert("Usuário não encontrado.. Tente novamente.");
            }
    } while (loginUsuario !== usuario);

    do {
        loginSenha = prompt("Digite sua senha de login:");
        if (loginSenha !== senha) {
            alert(usuario + ", sua senha está incorreta.. Tente novamente.");
        }
        } while (loginSenha !== senha);

            alert("Login efetuado com sucesso!");
            alert("Clique em 'OK' para acessar o sistema."); 
            alert("Bem vindo "+ usuario +", estavamos esperando por você!");

        break;

        } else if (login === "n") {
            alert("Encerrando o sistema..");
        } else {
            alert("Digite 's' para sim e 'n' para não.");
        }

}while (true); 


    


