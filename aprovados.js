const alunos = ['manuel', 'jorge', 'juca', 'melissa', 'jean', 'júlia']

const alunosComNota = alunos.map(itemAtual =>{
    
    itemAtual = {
        nome: itemAtual,
        nota: notaAleatoria()
    }


    function notaAleatoria(){
        let nota = Math.random() * 10

        return Number(nota.toFixed(1))
    }

    return itemAtual
})

// Retorna apenas os alunos que tiveram a nota maior ou igual à 6
const aprovados = (item) => {
    return item.filter(item => item.nota >= 6)
}



// console.log(alunosComNota)
console.log(aprovados(alunosComNota))