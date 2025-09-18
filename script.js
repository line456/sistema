// cria um objeto pra armazenaros dados do usuario
let usuario ={
    nome: "",
    senha: ""
}
let ativo = true

while (ativo){
    let pag_entrada = prompt("Bem Vindo ao nosso sistema, o que deseja?  \n1-cadastrar \n2-entrar \n3-sair ") 
//verificar se a opção escolhida foi 1 
if (pag_entrada == 1){
  let nomeprompt= prompt("digite seu melhor nome: ")
  //verificar se o nome não esta vazio 
 if(nomeprompt!= ""){
    let senhaprompt = prompt("digite sua melhor senha: ") 
    //salva nome e senha no objeto usuario
    if (senhaprompt!="" ){
        usuario.nome = nomeprompt
        usuario.senha = senhaprompt
        alert("Seja bem vindo ao nosso sistema" + usuario.nome)
    }
    }
    //caso se tiver alguma coisa vazia, ele avisa
     else{
      alert("Digite alguma coisa no prompt !!")
    }

}
//verificar se a opção escolhida foi o 2
else if (pag_entrada == 2 ){
   let nomeprompt = prompt("Digite seu nome de usuario") 
   //verifica se o nome digitado é igual o nome cadastrado
   if (nomeprompt == usuario.nome){
    let senhaprompt = prompt ("Digite sua senha: ")
     //verifica se a senha digitada é igual á senha cadastrada
     if (senhaprompt == usuario.senha )
        alert("seja bem vindo ao meu sistema !! " + usuario.nome )
     else {
        alert("Senha de usuario não encontrado em nosso banco !! ") // senha incorreta 
     }
   }
   else {
    alert("Nome de usuario não encontrado em nosso banco!!") // nome incorreto 
   }
}
// verificar se a opção escolhida foi a 3 
else if (pag_entrada == 3 ){
    alert("ate logo")
    pag_entrada= false 
}
// caso o usuario digite qualquer valor diferente de 1,2 ou 3
else {
    alert( "digite alguma das opções presente no sistema ")
}
}