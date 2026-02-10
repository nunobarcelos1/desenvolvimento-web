function calculategrade(p1, p2, f) {
    var notaFinal = (p1 * 0.3) + (p2 * 0.4) + (f * 0.3);

    if (notaFinal >= 9.5) {
        console.log("Aluno aprovado");
    }
    else {
        console.log("Aluno reprovado");
    }

}
calculategrade(10, 12, 5);


function nomeDoMes(numero) {
    switch (numero) {
        case 1: console.log("Janeiro"); break;
        case 2: console.log("Fevereiro"); break;
        case 3: console.log("Março"); break;
        case 4: console.log("Abril"); break;
        case 5: console.log("Maio"); break;
        case 6: console.log("Junho"); break;
        case 7: console.log("Julho"); break;
        case 8: console.log("Agosto"); break;
        case 9: console.log("Setembro"); break;
        case 10: console.log("Outubro"); break;
        case 11: console.log("Novembro"); break;
        case 12: console.log("Dezembro"); break;
        default: console.log("Mês inválido");
    }
}


