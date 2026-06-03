function consumirAPI() {

    var url = 'https://api.jikan.moe/v4/seasons/2011/fall?sfw'

    fetch(url)
    .then(respuesta => respuesta.json())
    .then(datos => poblarTabla(datos.data))

}

function poblarTabla(animes) {

    var tabla = document.getElementById('tablaAnime')

    for (var anime of animes) {

        var fila = tabla.insertRow()

        fila.insertCell().innerHTML = anime.title_english
        fila.insertCell().innerHTML = anime.synopsis
        fila.insertCell().innerHTML = anime.year
        fila.insertCell().innerHTML = '<img src="' + anime.images.jpg.image_url + '" alt="' + anime.title + '">'
        fila.insertCell().innerHTML = anime.episodes

    }

}