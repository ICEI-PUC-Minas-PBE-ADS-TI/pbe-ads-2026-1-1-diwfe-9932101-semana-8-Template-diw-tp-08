// ========================================
// B.1 - DEFINIÇÃO DOS DADOS (JSON)
// ========================================

const catalogo = [
    {
        id: 1,
        titulo: "Breaking Bad",
        tipo: "serie",
        ano: 2008,
        generos: ["drama", "crime"],
        nota: 9.5,
        assistido: true
    },

    {
        id: 2,
        titulo: "Interestelar",
        tipo: "filme",
        ano: 2014,
        generos: ["ficção científica", "drama"],
        nota: 9.0,
        assistido: true
    },

    {
        id: 3,
        titulo: "The Batman",
        tipo: "filme",
        ano: 2022,
        generos: ["ação"],
        nota: 8.4,
        assistido: false
    },

    {
        id: 4,
        titulo: "Dark",
        tipo: "serie",
        ano: 2017,
        generos: ["mistério", "ficção científica"],
        nota: 8.8,
        assistido: true
    },

    {
        id: 5,
        titulo: "Vingadores: Ultimato",
        tipo: "filme",
        ano: 2019,
        generos: ["ação", "aventura"],
        nota: 8.9,
        assistido: false
    },

    {
        id: 6,
        titulo: "Round 6",
        tipo: "serie",
        ano: 2021,
        generos: ["suspense", "drama"],
        nota: 8.0,
        assistido: true
    }
];


// ========================================
// B.2 - ACESSO E LEITURA DOS DADOS
// ========================================

console.log("CATÁLOGO COMPLETO:");
console.log(catalogo);

console.log("Título do primeiro item:");
console.log(catalogo[0].titulo);

console.log("Ano do último item:");
console.log(catalogo[catalogo.length - 1].ano);

console.log("Segundo gênero do terceiro item:");

if (catalogo[2].generos[1]) {
    console.log(catalogo[2].generos[1]);
} else {
    console.log("O terceiro item possui apenas um gênero.");
}


// ========================================
// B.3 - ITERAÇÕES COM ITERATORS
// ========================================


// A) forEach

console.log("LISTAGEM DE TÍTULOS:");

catalogo.forEach(item => {
    console.log(`- [${item.tipo}] ${item.titulo} (${item.ano})`);
});


// B) map

const titulosEmCaixaAlta = catalogo.map(item => item.titulo.toUpperCase());

console.log("TÍTULOS EM MAIÚSCULO:");
console.log(titulosEmCaixaAlta);


// C) filter

const naoAssistidos = catalogo.filter(item => item.assistido === false);

console.log("QUANTIDADE DE NÃO ASSISTIDOS:");
console.log(naoAssistidos.length);


// D) find

const itemNotaAlta = catalogo.find(item => item.nota >= 9);

console.log("PRIMEIRO ITEM COM NOTA >= 9:");

if (itemNotaAlta) {
    console.log(`${itemNotaAlta.titulo} - Nota: ${itemNotaAlta.nota}`);
} else {
    console.log("Nenhum item encontrado.");
}


// E) reduce

const somaNotas = catalogo.reduce((acumulador, item) => {
    return acumulador + item.nota;
}, 0);

const mediaGeral = somaNotas / catalogo.length;

const assistidos = catalogo.filter(item => item.assistido);

const somaAssistidos = assistidos.reduce((acumulador, item) => {
    return acumulador + item.nota;
}, 0);

const mediaAssistidos = somaAssistidos / assistidos.length;

console.log("MÉDIA GERAL:");
console.log(mediaGeral.toFixed(2));

console.log("MÉDIA DOS ASSISTIDOS:");
console.log(mediaAssistidos.toFixed(2));


// F) some e every

const existeAntes2000 = catalogo.some(item => item.ano < 2000);

const todosTemGenero = catalogo.every(item => item.generos.length > 0);

console.log("EXISTE ITEM ANTES DE 2000?");
console.log(existeAntes2000);

console.log("TODOS POSSUEM GÊNERO?");
console.log(todosTemGenero);


// ========================================
// B.4 - SAÍDA NA TELA (DOM)
// ========================================

const output = document.getElementById("output");

const quantidadeFilmes = catalogo.filter(item => item.tipo === "filme").length;

const quantidadeSeries = catalogo.filter(item => item.tipo === "serie").length;


// Ranking Top 3

const ranking = [...catalogo]
    .sort((a, b) => b.nota - a.nota)
    .slice(0, 3);

let rankingHTML = "";

ranking.forEach(item => {
    rankingHTML += `<li>${item.titulo} - Nota: ${item.nota}</li>`;
});


output.innerHTML = `
    <h2>Resumo do Catálogo</h2>

    <p><strong>Total de itens:</strong> ${catalogo.length}</p>

    <p><strong>Quantidade de filmes:</strong> ${quantidadeFilmes}</p>

    <p><strong>Quantidade de séries:</strong> ${quantidadeSeries}</p>

    <p><strong>Quantidade de não assistidos:</strong> ${naoAssistidos.length}</p>

    <p><strong>Média geral das notas:</strong> ${mediaGeral.toFixed(2)}</p>

    <h3>Top 3 Maiores Notas</h3>

    <ol>
        ${rankingHTML}
    </ol>
`;