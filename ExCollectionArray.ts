import readlinesync from "readline-sync";


function perguntar({ nome, quantidade }: { nome: string; quantidade: number; }) {
    const list: string[] = []

    while (list.length < quantidade) {
        const cor: string = readlinesync.question(`Digite a ${nome} (${list.length}/${quantidade}): `)
        list.push(...cor.trim().split(' ').filter(item => item))
    }

    if (list.length > quantidade) throw new Error(`O máximo de cores é ${quantidade}`)

    return list
}


function mostrar({ titulo, cores, prefixo = ' '.repeat(4) }: { titulo: string; cores: string[]; prefixo?: string; }): undefined {
    console.log()
    console.log(titulo)
    for (const cor of cores) console.log(`${prefixo}${cor}`)
}

const QUANTIDADE_DE_CORES = 5

const cores = perguntar({ nome: 'cor', quantidade: QUANTIDADE_DE_CORES })

mostrar({
    titulo: 'Listar todas as cores:',
    cores,
})
mostrar({
    titulo: 'Ordenar as cores:',
    cores: cores.sort()
})
