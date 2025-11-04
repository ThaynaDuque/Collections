import readlinesync from "readline-sync";


function perguntar<T>({ nome, quantidade, tipo }: { nome: string; quantidade: number; tipo: (value: unknown) => T }) {
    const set: Set<T> = new Set()

    while (set.size < quantidade) {
        const item: string = readlinesync.question(`Entrada ${nome && `de ${nome}`}(${set.size}/${quantidade}): `)
        const numeros = item.trim().split(' ').filter(item => item).map(tipo)
        for (const numero of numeros) set.add(numero)
    }

    if (set.size > quantidade) throw new Error(`O máximo de valores é ${quantidade}`)

    return set
}


function mostrar<T>({ titulo, valores, prefixo = ' ' }: { titulo: string; valores: Iterable<T>; prefixo?: string; }): undefined {
    console.log()
    console.log(titulo)
    for (const valor of valores) console.log(`${prefixo}${valor}`)
}


const numeros = perguntar({
    tipo: Number,
    nome: 'numero',
    quantidade: 10,
})

mostrar({
    titulo: 'Listar dados do Set:',
    valores: numeros,
})