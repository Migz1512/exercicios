
function certificador(x){
    if(x > 0 && x <= 10){
        let f = ((5 * x) + 4) / ((2 * x) + 1)
        return f
    }else{
        return 'Valor Fora da Faixa de Cálculo Permitida'
    }

}

function principal(){
    let x = Number(document.getElementById('x').value)

    let verificar = certificador(x)

    console.log(verificar)

    resposta.innerHTML = ``
    resposta.innerHTML += `O Resultado da Equação é: <br> ${verificar}`
}