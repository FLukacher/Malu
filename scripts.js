function contactar(perfume){

let numero = "5491169304416"

let mensaje = `Hola!
Vengo desde la página web de *Perfumes Malu*.

Quería consultar por el siguiente perfume:

Marca: ${perfume.marca}
Perfume: ${perfume.nombre}
Tipo: ${perfume.genero}

¿Está disponible actualmente?

Muchas gracias.`

let url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`

window.open(url, "_blank")
}
const perfumes = [

{marca:"Lattafa", nombre:"Qaed Al Fursan Black", genero:"Masculino", precio:"$50.000", img:"img/perfumes/qaed-al-fursan-black.jpg"},
{marca:"Lattafa", nombre:"Qaed Al Fursan White", genero:"Masculino", precio:"$50.000", img:"img/perfumes/qaed-al-fursan-white.jpg"},
{marca:"Lattafa", nombre:"Hawas Malibu", genero:"Unisex", precio:"$96.000", img:"img/perfumes/hawas-malibu.jpg"},
{marca:"French Avenue", nombre:"Liquid Brun", genero:"Masculino", precio:"$85.000", img:"img/perfumes/liquid-brun.jpg"},
{marca:"Al Haramain", nombre:"Amber Oud Ruby", genero:"Masculino", precio:"$150.000", img:"img/perfumes/amber-oud-ruby.jpg"},
{marca:"Versace", nombre:"Eros Flame", genero:"Masculino", precio:"$165.000", img:"img/perfumes/eros-flame.jpg"},

{marca:"Lattafa", nombre:"Badee Al Oud Amethyst", genero:"Unisex", precio:"$60.000", img:"img/perfumes/badee-amethyst.jpg"},
{marca:"Lattafa", nombre:"Maahir Legacy", genero:"Masculino", precio:"$55.000", img:"img/perfumes/maahir-legacy.jpg"},
{marca:"Lattafa", nombre:"Badee Al Oud For Glory", genero:"Masculino", precio:"$60.000", img:"img/perfumes/for-glory.jpg"},

{marca:"Lattafa", nombre:"Yara Rosa", genero:"Femenino", precio:"$45.000", img:"img/perfumes/yara-rosa.jpg"},
{marca:"Lattafa", nombre:"Yara Tous", genero:"Unisex", precio:"$40.000", img:"img/perfumes/yara-tous.jpg"},
{marca:"Lattafa", nombre:"Yara Candy", genero:"Femenino", precio:"$55.000", img:"img/perfumes/yara-candy.jpg"},

{marca:"Armaf", nombre:"Odyssey Aqua", genero:"Masculino", precio:"$75.000", img:"img/perfumes/odyssey-aqua.jpg"},
{marca:"Armaf", nombre:"Odyssey Homme", genero:"Masculino", precio:"$120.000", img:"img/perfumes/odyssey-homme.jpg"},

{marca:"Lattafa", nombre:"The Kingdom", genero:"Masculino", precio:"$60.000", img:"img/perfumes/the-kingdom.jpg"},
{marca:"Lattafa", nombre:"Fakhar Pride Gold", genero:"Unisex", precio:"$55.000", img:"img/perfumes/fakhar-gold.jpg"},
{marca:"Lattafa", nombre:"Fakhar Rose Gold", genero:"Femenino", precio:"$65.000", img:"img/perfumes/fakhar-rose.jpg"},
{marca:"Lattafa", nombre:"Fakhar Black", genero:"Masculino", precio:"$65.000", img:"img/perfumes/fakhar-black.jpg"},

{marca:"Lattafa", nombre:"Asad Bourbon", genero:"Masculino", precio:"$60.000", img:"img/perfumes/asad-bourbon.jpg"},
{marca:"Lattafa", nombre:"Asad Zanzibar", genero:"Masculino", precio:"$45.000", img:"img/perfumes/asad-zanzibar.jpg"},

{marca:"Afnan", nombre:"9PM Rebel", genero:"Unisex", precio:"$75.000", img:"img/perfumes/9pm-rebel.jpg"},
{marca:"Afnan", nombre:"9PM", genero:"Masculino", precio:"$85.000", img:"img/perfumes/9pm.jpg"},

{marca:"Lattafa", nombre:"Khamrah Qahwa", genero:"Unisex", precio:"$60.000", img:"img/perfumes/khamrah-qahwa.jpg"},
{marca:"Lattafa", nombre:"Khamrah Dukhan", genero:"Masculino", precio:"$53.000", img:"img/perfumes/khamrah-dukhan.jpg"},
{marca:"Lattafa", nombre:"Khamrah", genero:"Unisex", precio:"$50.000", img:"img/perfumes/khamrah.jpg"},

{marca:"Armaf", nombre:"Club de Nuit Intense", genero:"Masculino", precio:"$65.000", img:"img/perfumes/cdn-intense.jpg"},
{marca:"Armaf", nombre:"Club de Nuit Urban Elixir", genero:"Masculino", precio:"$85.000", img:"img/perfumes/cdn-urban.jpg"},
{marca:"Armaf", nombre:"Club de Nuit Intense Woman", genero:"Femenino", precio:"$65.000", img:"img/perfumes/cdn-woman-intense.jpg"},
{marca:"Armaf", nombre:"Club de Nuit Woman", genero:"Femenino", precio:"$65.000", img:"img/perfumes/cdn-woman.jpg"},
{marca:"Armaf", nombre:"Club de Nuit Untold", genero:"Unisex", precio:"$85.000", img:"img/perfumes/cdn-untold.jpg"},

{marca:"Rasasi", nombre:"Hawas Black", genero:"Masculino", precio:"$65.000", img:"img/perfumes/hawas-black.jpg"},
{marca:"Rasasi", nombre:"Hawas Ice", genero:"Masculino", precio:"$80.000", img:"img/perfumes/hawas-ice.jpg"},
{marca:"Rasasi", nombre:"Hawas For Him", genero:"Masculino", precio:"$57.000", img:"img/perfumes/hawas.jpg"},

{marca:"Bharara", nombre:"King", genero:"Masculino", precio:"$140.000", img:"img/perfumes/bharara-king.jpg"},

{marca:"Al Haramain", nombre:"Amber Oud Dubai Night", genero:"Unisex", precio:"$100.000", img:"img/perfumes/dubai-night.jpg"},
{marca:"Al Haramain", nombre:"Amber Oud Gold", genero:"Unisex", precio:"$100.000", img:"img/perfumes/amber-oud-gold.jpg"},

{marca:"Lattafa", nombre:"Eclaire", genero:"Femenino", precio:"$55.000", img:"img/perfumes/eclaire.jpg"},
{marca:"Lattafa", nombre:"Badee Sublime", genero:"Unisex", precio:"$60.000", img:"img/perfumes/badee-sublime.jpg"},
{marca:"Lattafa", nombre:"Haya Pink", genero:"Femenino", precio:"$55.000", img:"img/perfumes/haya-pink.jpg"},
{marca:"Lattafa", nombre:"Badee Noble Blush", genero:"Femenino", precio:"$55.000", img:"img/perfumes/noble-blush.jpg"},

{marca:"Lattafa", nombre:"Maahir Black", genero:"Unisex", precio:"$60.000", img:"img/perfumes/maahir-black.jpg"},

{marca:"Lattafa", nombre:"His Confession", genero:"Masculino", precio:"$65.000", img:"img/perfumes/his-confession.jpg"},
{marca:"Lattafa", nombre:"Her Confession", genero:"Femenino", precio:"$65.000", img:"img/perfumes/her-confession.jpg"},

{marca:"Lattafa", nombre:"Yara Moi", genero:"Femenino", precio:"$45.000", img:"img/perfumes/yara-moi.jpg"},

{marca:"Armaf", nombre:"Odyssey Candee", genero:"Femenino", precio:"$45.000", img:"img/perfumes/odyssey-candee.jpg"},
{marca:"Armaf", nombre:"Odyssey Mandarin Sky", genero:"Masculino", precio:"$60.000", img:"img/perfumes/mandarin-sky.jpg"},
{marca:"Armaf", nombre:"Odyssey Limoni", genero:"Unisex", precio:"$50.000", img:"img/perfumes/odyssey-limoni.jpg"},

{marca:"Armaf", nombre:"9AM Dive", genero:"Masculino", precio:"$80.000", img:"img/perfumes/9am-dive.jpg"},
{marca:"Armaf", nombre:"9PM Pour Femme", genero:"Femenino", precio:"$80.000", img:"img/perfumes/9pm-femme.jpg"},

{marca:"Lattafa", nombre:"Asad Zanzibar Limited Edition", genero:"Masculino", precio:"$55.000", img:"img/perfumes/asad-zanzibar-limited.jpg"},
{marca:"Lattafa", nombre:"Asad Black", genero:"Masculino", precio:"$65.000", img:"img/perfumes/asad-black.jpg"}

];
const grid = document.getElementById("catalogo-grid");

perfumes.forEach(p => {

grid.innerHTML += `

<div class="card">

<div class="perfume-icon">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="70" height="70" fill="none" stroke="#8b5e34" stroke-width="1.5">
<rect x="7" y="8" width="10" height="12" rx="2"/>
<line x1="9" y1="8" x2="9" y2="5"/>
<line x1="15" y1="8" x2="15" y2="5"/>
<rect x="10" y="3" width="4" height="2" rx="1" fill="#8b5e34"/>
</svg>
</div>

<h3>${p.marca}</h3>

<p>${p.nombre} · ${p.genero}</p>

<div class="price">${p.precio}</div>

<button onclick='contactar(${JSON.stringify(p)})' class="btn">

Consultar

<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="white" viewBox="0 0 24 24">
<path d="M20.52 3.48A11.79 11.79 0 0 0 12.01 0C5.38 0 .02 5.36.02 11.99c0 2.11.55 4.17 1.6 6L0 24l6.18-1.62a11.95 11.95 0 0 0 5.83 1.49h.01c6.63 0 12-5.36 12-11.99 0-3.2-1.25-6.21-3.5-8.4z"/>
</svg>

</button>

</div>

`;

});

