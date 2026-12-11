const drinks = [
  {name:"Fernet con coca", tier:"basica", note:"Amargo y clásico", color:"#3e2115", accent:"#d39b4a", garnish:"lime",recipeName:"Fernet con coca",recipe:["Fernet","Coca-Cola"]},
  {name:"Campari", tier:"basica", note:"Amargo italiano", color:"#c62e27", accent:"#e29b44", garnish:"orange",recipe:null},
  {name:"Gin tonic", tier:"basica", note:"Fresco y aromático", color:"#d2d7b1", accent:"#79915a", garnish:"lime",recipe:["1,5 oz gin","Completar con tónica"],recipeName:"Gin tonic",garnishNote:"Rodaja de limón"},
  {name:"Gancia", tier:"basica", note:"Aperitivo argentino", color:"#c98535", accent:"#eac267", garnish:"orange",recipe:["4 oz de Gancia","1 oz de Sweet & Sour"],recipeName:"Gancia batido",garnishNote:"Triángulo de limón"},
  {name:"Vermut", tier:"basica", note:"Un clásico de la casa", color:"#842b28", accent:"#dcaa5b", garnish:"orange",recipeName:"Vermut",recipe:["Cinzano","Soda"]},
  {name:"Destornillador", tier:"basica", note:"Vodka y naranja", color:"#e99a32", accent:"#f1c054", garnish:"orange",recipe:["1,5 oz vodka","Completar con jugo de naranja"],recipeName:"Destornillador",garnishNote:"1 rodaja de naranja"},
  {name:"Cuba libre", tier:"normal", note:"Ron, cola y lima", color:"#593329", accent:"#a5bd62", garnish:"lime",recipe:["1,5 oz ron","Completar con Coca-Cola"],recipeName:"Cuba libre",garnishNote:"Rodaja de limón"},
  {name:"Sex on the beach", tier:"normal", note:"Frutal y vibrante", color:"#ed7651", accent:"#efb74f", garnish:"orange",recipe:["1,5 oz vodka","1 oz licor de durazno","2,5 oz jugo de naranja","1 oz granadina"],recipeName:"Sex on the beach",garnishNote:"Rodaja de naranja"},
  {name:"Daiquiri", tier:"normal", note:"Equilibrio cítrico", color:"#e1cf9a", accent:"#9cb75e", garnish:"lime",recipe:["1,5 oz ron","1 oz jugo de limón","0,25 oz jarabe"],recipeName:"Daiquiri clásico",garnishNote:"Twist de lima"},
  {name:"Piña colada", tier:"normal", note:"Cremosa y tropical", color:"#efe0a6", accent:"#d8a84e", garnish:"pineapple",recipe:["1,5 oz ron","2 oz zumo de piña","0,5 oz leche de coco","1 oz jarabe"],recipeName:"Piña colada",garnishNote:"Rodaja de fruta y cereza"},
  {name:"Tequila sunset", tier:"normal", note:"Capas al atardecer", color:"#ed7c3a", accent:"#bf3340", garnish:"orange",recipe:["1,5 oz tequila","3,5 oz jugo de naranja","1 oz granadina"],recipeName:"Tequila Sunrise",garnishNote:"Rodaja de naranja"},
  {name:"Americano", tier:"normal", note:"Burbujas y aperitivo", color:"#b84b31", accent:"#e4a64c", garnish:"orange",recipe:["1,5 oz Campari","1 oz vermut rojo","Un splash de soda"],recipeName:"Americano",garnishNote:"Piel de limón"},
  {name:"Ferroviario", tier:"normal", note:"Tradición argentina", color:"#ba7541", accent:"#e0b664", garnish:"orange",recipeName:"Ferroviario · receta de referencia",recipe:["45 ml Fernet","45 ml Vermut Rosso","Completar con soda"],garnishNote:"½ rodaja de limón"},
  {name:"Negroni", tier:"premium", note:"Intenso y elegante", color:"#c4392e", accent:"#e1a44a", garnish:"orange",recipe:["1 oz gin","1 oz vermut rojo","1 oz Campari"],recipeName:"Negroni",garnishNote:"Rodaja de naranja"},
  {name:"Long island", tier:"premium", note:"Un clásico con carácter", color:"#a95431", accent:"#dbc267", garnish:"lemon",recipe:["0,5 oz vodka","0,5 oz tequila","0,5 oz ron blanco","0,5 oz gin","0,5 oz triple sec","0,75 oz jugo de limón","1 oz syrup simple","Completar con Coca-Cola"],recipeName:"Long Island Ice Tea",garnishNote:"Rodaja de limón"},
  {name:"Caipiriña", tier:"premium", note:"Lima, azúcar y cachaça", color:"#d7d39c", accent:"#6e9454", garnish:"lime",recipe:["1,5 oz cachaça","1 oz Sweet & Sour","1 oz jarabe","4 triángulos de limón","Hielo molido (opcional)"],recipeName:"Caipiriña de lima",garnishNote:"Triángulo de limón y borde de azúcar"},
  {name:"Caipiroska", tier:"premium", note:"Vodka y lima fresca", color:"#d5d99f", accent:"#83a455", garnish:"lime",recipe:["1,5 oz vodka","1 oz sour mix","1 oz pulpa de frutilla","4 triángulos de limón","Hielo molido (opcional)"],recipeName:"Caipiroska de frutilla",garnishNote:"Triángulo de limón y borde de azúcar"},
  {name:"Mojito", tier:"premium", note:"Menta, lima y frescura", color:"#c6d6a0", accent:"#66885b", garnish:"mint",recipe:["1,5 oz ron","0,75 oz Sweet & Sour","0,25 oz jarabe","1 rama de menta","4 triángulos de limón","Soda","3 golpes de Angostura bitter"],recipeName:"Mojito",garnishNote:"Menta y triángulo de limón"},
  {name:"Pitufo", tier:"premium", note:"Dulce y azul", color:"#418cc1", accent:"#edcf6c", garnish:"lemon",recipeName:"Pitufo",recipe:["Piña Colada","Blue curazao"]},
  {name:"Iguana", tier:"premium", note:"Tropical y colorido", color:"#91b44b", accent:"#e3bd4c", garnish:"lime",recipe:["1,5 oz Gancia","1 oz licor de kiwi","1 oz Sweet & Sour","Completar con Sprite"],recipeName:"Piel de iguana",garnishNote:"1 rodaja de limón"},
  {name:"Old fashioned", tier:"premium", note:"El whiskey de siempre", color:"#ac632b", accent:"#e0ad54", garnish:"orange",recipe:["1 cucharadita de azúcar","2 oz whisky","3 gotas de Angostura","Un dash de soda"],recipeName:"Old Fashioned",garnishNote:"Naranja y cereza"},
  {name:"Pantera rosa", tier:"premium", note:"Suave y rosada", color:"#e898ae", accent:"#d7bd73", garnish:"cherry",recipe:["2 oz vodka","2 oz Piña Colada","1,5 oz granadina"],recipeName:"Pantera rosa",garnishNote:"1 rodaja de naranja"}
];
const tiers = {
  basica:{title:"Barra Básica",kicker:"SELECCIÓN CLÁSICA",description:"Una selección de tragos conocidos para disfrutar sin vueltas.",levels:["basica"]},
  normal:{title:"Barra Normal",kicker:"MÁS PARA DESCUBRIR",description:"Suma nuevas combinaciones a todos los clásicos de la barra básica.",levels:["basica","normal"]},
  premium:{title:"Barra Premium",kicker:"LA EXPERIENCIA COMPLETA",description:"Toda la carta: los favoritos básicos, más la variedad y los tragos premium.",levels:["basica","normal","premium"]}
};
const glass = (d) => {
  const garnish = d.garnish==="mint"
    ? '<path d="M57 36c-10-14 2-24 13-17 9-8 18 1 11 11-6 8-15 10-24 6Z" fill="#66885b"/><path d="M68 38 77 22" stroke="#f1eee1" stroke-width="1.5"/>'
    : d.garnish==="pineapple"
      ? '<path d="M60 37 57 22l10 8 2-15 6 14 9-10-3 17Z" fill="#6f8c52"/><path d="M62 39 84 39 82 49 64 49Z" fill="#e4b842"/>'
      : d.garnish==="cherry"
        ? '<path d="M67 30c-3-13 4-18 12-20" fill="none" stroke="#557449" stroke-width="2"/><circle cx="65" cy="35" r="6" fill="#a92d42"/><circle cx="80" cy="34" r="6" fill="#b52e47"/>'
        : '<circle cx="74" cy="32" r="12" fill="#d8d07f"/><circle cx="74" cy="32" r="8.5" fill="#f3e9ad"/><path d="M74 24v16M66 32h16M68.4 26.4l11.2 11.2M79.6 26.4 68.4 37.6" stroke="#aaa361" stroke-width="1"/>';
  return `<svg viewBox="0 0 148 180" role="img" aria-label="Ilustración de ${d.name}">
    <defs><linearGradient id="drink-${d.name.replaceAll(" ","-")}" x1="0" x2="0" y1="0" y2="1"><stop stop-color="${d.accent}" stop-opacity=".96"/><stop offset="1" stop-color="${d.color}"/></linearGradient></defs>
    <path d="M37 54h74l-8 87a9 9 0 0 1-9 8H54a9 9 0 0 1-9-8Z" fill="#f3eee0" fill-opacity=".46" stroke="#fffdf6" stroke-width="3"/>
    <path d="M41 78h66l-5 62a6 6 0 0 1-6 5H53a6 6 0 0 1-6-5Z" fill="url(#drink-${d.name.replaceAll(" ","-")})" opacity=".96"/>
    <path d="M38 55h72" stroke="#fffdf6" stroke-width="4" stroke-linecap="round"/>
    <path d="M52 78h9M67 78h9M82 78h9" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/>
    ${garnish}<path d="m97 48 20-30" stroke="#d9c89c" stroke-width="4" stroke-linecap="round"/><path d="M56 151h36m-18 0v9m-15 3h30" stroke="#fffdf6" stroke-width="3" stroke-linecap="round"/>
  </svg>`;
};
const grid=document.querySelector("#drink-grid");
const tabs=[...document.querySelectorAll(".bar-tab")];
function render(tier){
  const config=tiers[tier];
  const included=drinks.filter(d=>config.levels.includes(d.tier));
  document.querySelector("#tier-kicker").textContent=config.kicker;
  document.querySelector("#tier-title").textContent=config.title;
  document.querySelector("#tier-description").textContent=config.description;
  document.querySelector("#drink-count").textContent=included.length;
  grid.innerHTML=included.map((d,i)=>`<article class="drink-card" style="animation-delay:${Math.min(i*28,300)}ms">
    <div class="drink-art">${glass(d)}</div>
    <div class="drink-info"><div><h3>${d.name}</h3><p>${d.note}</p></div><span class="drink-index">${String(i+1).padStart(2,"0")}</span></div>
    <details class="recipe-details">
      <summary>Ver ingredientes</summary>
      ${d.recipe ? `<p class="recipe-name">${d.recipeName}</p><ul>${d.recipe.map(item=>`<li>${item}</li>`).join("")}</ul>${d.garnishNote ? `<p class="recipe-garnish"><strong>Decoración:</strong> ${d.garnishNote}</p>` : ""}` : `<p class="recipe-missing">La receta de este trago no aparece en las fotos compartidas.</p>`}
    </details>
  </article>`).join("");
  tabs.forEach(tab=>{
    const active=tab.dataset.tier===tier;
    tab.classList.toggle("is-active",active);
    tab.setAttribute("aria-selected",String(active));
  });
}
tabs.forEach(tab=>tab.addEventListener("click",()=>render(tab.dataset.tier)));
document.querySelector("#year").textContent=new Date().getFullYear();
render("basica");
