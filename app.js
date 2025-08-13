let numeroMinimo = 1;
let numeroMaximo = 100;
alert('Olá Mundo');
alert('Bem vindo ao jogo do número secreto, vamos jogar?');
alert(`Você possuirá um número aleatório de tentativas para descobrir o número secreto que está entre ${numeroMinimo} e ${numeroMaximo}, vamos lá?`);
// alert --> mensagme de alerta no navegador para o usuário
let numeroSecreto = Math.floor(Math.random() * numeroMaximo + 1);
let numeroTentativas = Math.floor(Math.random() * 6 + 10);
let chute; 
let tentativas = 1;
console.log('Não abusa das respotas do console, vai acabar com sua experiência com o jogo!');
console.log('Número Secreto: ' + numeroSecreto);


// let = define uma variável, que pode ser definida pelo usuário com 
// o 'prompt'
// const também define uma variável, mas não pode ser modificada

/*let contador = 3;
while (contador > 0) {
    if (contador > 1) {
    alert('vamos iniciar em ' + contador + ' cliques')
        } else {
        alert('vamos iniciar em ' + contador + ' clique')}
    contador--;
}*/

while (chute != numeroSecreto){
    let palavraTentativas = numeroTentativas != 1 ? ' tentativas' : ' tentativa';
    chute = prompt('Escolha um número entre ' + numeroMinimo + ' e ' + numeroMaximo + '. Você tem ' + numeroTentativas + palavraTentativas);
    chute = parseInt(chute);
    if (Number.isNaN(chute) || chute > numeroMaximo || chute < numeroMinimo) {
        alert('Entrada inválida. Por favor, digite um número entre ' + numeroMinimo + ' e ' + numeroMaximo);
    } else {
        if (chute === numeroSecreto && tentativas === 1) {
            alert(`Isso aí! você descobriu o número secreto (${numeroSecreto}) com ${tentativas} tentativa`);
        }   
        if (chute === numeroSecreto && tentativas > 1) {
            alert(`Isso aí! você descobriu o número secreto (${numeroSecreto}) com ${tentativas} tentativas`);
        } else {
                if (chute > numeroSecreto){
                    alert('Você errou :( ' + `O número secreto é menor que ${chute}`);
                }
                if (chute < numeroSecreto){
                    alert('Você errou :( ' + `O número secreto é maior que ${chute}`);
                }
                tentativas++
                numeroTentativas--;
            } 
    }
    if (numeroTentativas === 0) {
        alert('Você excedeu o número máximo de tentativas. O número secreto era ' + numeroSecreto);
        break;
    }
}

console.log('Valor do chute: ' + chute);
console.log('Número Secreto: ', numeroSecreto);
console.log('Resultado da comparação:', chute === numeroSecreto);