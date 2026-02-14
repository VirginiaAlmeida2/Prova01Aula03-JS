let nome  = ""

while(true){
    const menu = prompt("Escolha uma opção: 1- Adicionar nome \n 2- Sair" )

    if(menu === "1"){
        const nomeRegistrado = prompt("Digite o seu nome: ")
        nome = nomeRegistrado
        const opcao = prompt(nome + " Você deseja sair? ")

        if(opcao === "sim"){
            alert("Saindo...")
            break
        }
        else{
            alert("Bem-vindo(a) " + nome)
            break
        }
    }
    else if(menu === "2"){
        alert("Encerrando o programa")
        break
    }
    else{
        alert("Opção inválida!")
    }
}
console.log(nome)