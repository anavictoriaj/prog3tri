const url = 'https://raw.githubusercontent.com/timreis/api/refs/heads/main/vic.json'

async function vizualizarInformacoesGlobais() {
    const res = await fetch(url)
    const dados = await res.json()

    const paragrafo = document.createElement('p')
    paragrafo.classList.add('graficos-container__texto')
    paragrafo.innerHTML = `As músicas mais ouvidas são: Em primeiro lugar, temos Das Arabia com <span>${dados.Das_Arabia}</span> milhões, já em segundo The Cypher Deffect com <span>${dados.The_Cypher_Deffect}</span> milhões, em terceiro Doce Veneno, <span>${dados.Doce_Veneno}</span> milhões. Por último, Nada Bom, num total de <span>${dados.Nada_Bom}</span> milhões de ouvintes.`
    const container = document.getElementById('graficos-container')
    container.appendChild(paragrafo);
}

vizualizarInformacoesGlobais()
