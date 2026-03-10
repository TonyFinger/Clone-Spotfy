document.addEventListener("DOMContentLoaded", () => {

    const artistData = [
        { name: "Zé Neto e Cristiano", image: "IMG/artista-ze-neto-e-cristiano.jpeg" },
        { name: "Ana Castela", image: "IMG/artista-ana-castela.jpeg" },
        { name: "Mateus e Kauan", image: "IMG/artista-mateus-kauan.jpeg" },
        { name: "Meno K", image: "IMG/artista-menok.jpeg" },
        { name: "OG Marco", image: "IMG/artista-og-marco.jpeg" },
        { name: "Tz da Coronel", image: "IMG/artista-tz-da-coronel.jpeg" }
    ];

    const albumsData = [
        { name: "CAJU", artist: "Linker", image: "IMG/album-caju.jpeg" },
        { name: "O Céu Explica Tudo (Ao Vivo)", artist: "Henrique e Juliano", image: "IMG/album-o-ceu-explica-tudo.jpeg" },
        { name: "Escândalo Íntimo", artist: "Luíza Sonza", image: "IMG/album-escandalo-intimo.jpeg" },
        { name: "White Noise (Sleep and Relaxation Sounds)", artist: "Sleepy John", image: "IMG/album-white-noise.jpeg" },
        { name: "Vagabundo de Luxo", artist: "WIU", image: "IMG/album-vagabundo-de-luxo.jpeg" },
        { name: "Vida Loka", artist: "Racionais Mc", image: "IMG/album-vida-loka.jpeg" },
        { name: "XTRANHO", artist: "Matuê", image: "IMG/album-xtranho.jpeg" }
    ];

    const artistsContainer = document.querySelector(".artist-grid");
    const albumsContainer = document.querySelector(".albums-grid");

    /* ARTISTAS */

    artistData.forEach(artist => {

        const artistCard = document.createElement("div");
        artistCard.classList.add("artist-card");

        artistCard.innerHTML = `
            <img src="${artist.image}" alt="imagem do ${artist.name}">
            <div>
                <h3>${artist.name}</h3>
                <p>Artista</p>
            </div>
        `;

        artistsContainer.appendChild(artistCard);

    });

    /* ALBUNS */

    albumsData.forEach(album => {

        const albumCard = document.createElement("div");
        albumCard.classList.add("artist-card");

        albumCard.innerHTML = `
            <img src="${album.image}" alt="imagem do ${album.name}">
            <div>
                <h3>${album.name}</h3>
                <p>${album.artist}</p>
            </div>
        `;

        albumsContainer.appendChild(albumCard);

    });

});