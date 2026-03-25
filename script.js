
const usuario = document.getElementById("usuariousuario");
const senha = document.getElementById("senhausuario");
const botao = document.getElementById("botaotela");

const usuariocorreto = "admin";
const senhacorreta = "1234";



botao.addEventListener("click", () => {
    if(usuario.value === usuariocorreto && senha.value === senhacorreta){
        alert("login realizado com sucesso!!")
    }
})