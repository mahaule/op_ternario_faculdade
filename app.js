let numero1 = document.getElementById('n1')
let numero2 = document.getElementById('n2')
let div = document.getElementById('resultado')


function somar(){
    
    let num_1 = numero1.value
    let num_2 = numero2.value
    let soma = parseFloat(num_1) + parseFloat((num_2))

    div.innerHTML = `
    <p>A soma dos numeros ${num_1} e ${num_2} é ${soma}</p>`

    clearForm()
}

function clearForm(){

    numero1.value = ''
    numero2.value = ''
    numero1.focus()
    
}