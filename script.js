function enviarMensagem(){

let nome = document.getElementById("nome").value
let mensagem = document.getElementById("mensagem").value

let telefone = "5562996482709"

let texto = `Olá meu nome é ${nome} e gostaria de dizer: ${mensagem}`

let url = `https://wa.me/${telefone}?text=${encodeURIComponent(texto)}`

window.open(url, "_blank")

}
