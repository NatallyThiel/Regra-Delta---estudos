//Entrada for 0,0 = 0
//Entrada for 1,1 = 1

let e1c1 = 0, e2c1 = 0, re1 = 0;
let e1c2 = 1, e2c2 = 1, re2 = 1;

let pesos = [-1, -1];

let c = 1;

let ajustes = 0, repeticoes = 0, quantidadeAjustesNecessarios = 0;

function transferencia(soma){
    if (soma <= 0){
        return 0;
    }
    return 1;
}

function soma (valores){
    resultado = 0;
    valores.forEach(valores => {
        resultado += valores.entrada * valores.peso
    });

    return resultado
}

function ajuste(valores){
    i = 0;
    valores.forEach(valor => {
        valores[i].peso = valor.peso + c * (valor.resultadoDesejado - valor.resultadoObtido) * valor.entrada;
        i++;
    })
}

function minhaFuncaoAbstrata(entradas, pesos, resultadoEsperado)
{
    valores = [
    ];

    entradas.forEach(item => {
        valores.push({
            entrada: item,
            peso: pesos[i],
        })
        i++;
    })

    resultadoSoma = soma(valores);
    resultadoObtido = transferencia(resultadoSoma);

    if (resultadoObtido != resultadoEsperado) {
        
        i = 0;
        valoresAjuste = [];
        entradas.forEach(item =>{
            valoresAjuste.push({
                entrada: item,
                peso: pesos[1],
                resultadoDesejado: resultadoEsperado,
                resultadoObtido: resultadoObtido
            });
            i++;
        });

        resultado = ajuste(valoresAjuste);

        i=0;
        resultado.forEach(item => {
            pesos[i] = item.peso;
            i++;
        })

        return {
            pesos: pesos,
            houveAjuste: true
        };
    }
    return {
        pesos: pesos,
        houveAjuste: false
    }
}


do {
    ajustes = 0;

    //caso 1
    resultado = minhaFuncaoAbstrata([e1c1, e2c1], pesos, re1);
    pesos = resultado.pesos;
    if (resultado.houveAjuste){
        ajustes++;
        quantidadeAjustesNecessarios++;
    }

    //caso 2
    resultado = minhaFuncaoAbstrata([e1c2, e2c2], pesos, re2);
    pesos = resultado.pesos;
    if (resultado.houveAjuste){
        ajustes++;
        quantidadeAjustesNecessarios++;
    }

    repetições++;
} while (ajustes != 0);

console.log("Os pesos apos o treinamento da rede é: " + pesos[0] + " e " + pesos[1]);
console.log("Quantidade de ajustes necessarios: " + quantidadeAjustesNecessarios);