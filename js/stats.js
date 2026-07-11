const anime =
AnimeStorage.getAll();

const total =
anime.length;

const completed =
anime.filter(
a=>a.status==="completed"
).length;

const episodes =
anime.reduce(
(sum,a)=>
sum +
Number(
a.currentEpisode||0
),
0
);

document.getElementById(
"totalAnime"
).textContent =
total;

document.getElementById(
"episodeCount"
).textContent =
episodes;

document.getElementById(
"completionRate"
).textContent =
total
?
Math.round(
completed/
total*100
)+"%"
:
"0%";

const genres = {};

anime.forEach(a=>{

if(!genres[a.genre]){

genres[a.genre]=0;

}

genres[a.genre]++;

});

const canvas =
document.getElementById(
"genreChart"
);

const ctx =
canvas.getContext("2d");

const entries =
Object.entries(genres);

const max =
Math.max(
...entries.map(
e=>e[1]
),
1
);

let y=40;

ctx.font =
"16px sans-serif";

entries.forEach(
([genre,count])=>{

ctx.fillText(
genre,
20,
y
);

ctx.fillRect(
120,
y-15,
(count/max)*300,
20
);

ctx.fillText(
count,
430,
y
);

y+=40;

});