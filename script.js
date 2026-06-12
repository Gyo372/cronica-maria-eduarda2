const pages = [

`No vigésimo quinto dia de abril,
o destino escreveu uma história esquecida pelo tempo...

Mas lembrada pelo coração.`,

`No segundo ano do ensino médio,
eu te vi novamente.

Cabelos cacheados como vento livre,
olhar firme como reinos antigos,
e um silêncio que mudou tudo.`,

`E então eu lembrei.

Nós já nos conhecíamos.
Muito antes disso.
Muito antes de entendermos o destino.`,

`Na igreja, sob luz serena,

um selinho aconteceu.

Pequeno para o mundo,
mas eterno na minha memória.`,

`Debaixo da árvore antiga,
o tempo parou.

O primeiro beijo não foi apenas um momento.

Foi um pacto silencioso com o destino.`,

`Maria Eduarda...

Em dois meses,
você se tornou o meu lar.

E se existirem infinitas vidas...

eu ainda escolheria você.`
];

let current = 0;

const text = document.getElementById("text");

function typeWriter(str, i = 0){
if(i < str.length){
text.innerHTML += str.charAt(i);
setTimeout(()=>typeWriter(str, i+1), 22);
}
}

function showPage(){
text.innerHTML = "";
typeWriter(pages[current]);
}

function nextPage(){
if(current < pages.length - 1){
current++;
showPage();
}
}

function prevPage(){
if(current > 0){
current--;
showPage();
}
}

/* inicial */
showPage();
