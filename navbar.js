class commonNav extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
<link rel="stylesheet" href="navbar.css">
<nav>
<h3>playlist.</h3>
<input type="text" name="pesquisar" id="pesquisar" placeholder="pesquisar">

<ul id="navInicio">
    <li class="ulTitle">
        <p>Início</p>
    </li>
    <li>
        <button>Recomendações</button>
    </li>
    <li>
        <button>Populares</button>
    </li>
    <li>
        <button>Recentes</button>
    </li>
    <li>
        <button>Rádio</button>
    </li>
</ul>

<ul id="navBiblioteca">
    <li class="ulTitle">
        <p>Biblioteca</p>
    </li>
    <li>
        <button>Álbuns</button>
    </li>
    <li>
        <button>Playlists</button>
    </li>
    <li>
        <button>Likes</button>
    </li>
</ul>

<div id="navSong">
    <div id="cover"></div>
    <div id="navSongText">
        <p class="songTitle">
            Titulo
        </p>
        <p class="nomeArtista">
            Artista exemplo
        </p>
    </div>
</div>
</nav>
        `
    }
}

customElements.define('common-nav', commonNav)