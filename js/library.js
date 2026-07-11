let currentRating = 0;
let imageData = "";
let editId = null;

const stars =
document.querySelectorAll(".star");

stars.forEach(star=>{

star.onclick=()=>{

currentRating=
Number(
star.dataset.rating
);

updateStars();

};

});

function updateStars(){

stars.forEach(star=>{

star.classList.toggle(
"active",
Number(star.dataset.rating)
<= currentRating
);

});

}

document
.getElementById("imageInput")
.addEventListener(
"change",
e=>{

const file =
e.target.files[0];

if(!file) return;

const reader =
new FileReader();

reader.onload=()=>{

imageData =
reader.result;

document
.getElementById(
"preview"
)
.src =
imageData;

};

reader.readAsDataURL(file);

}
);

document
.getElementById("saveBtn")
.onclick =
saveAnime;

function saveAnime(){

const anime={

title:
document
.getElementById("title")
.value,

genre:
document
.getElementById("genre")
.value,

year:
document
.getElementById("year")
.value,

totalEpisodes:
Number(
document
.getElementById(
"totalEpisodes"
).value
),

currentEpisode:
Number(
document
.getElementById(
"currentEpisode"
).value
),

status:
document
.getElementById(
"status"
).value,

rating:
currentRating,

memo:
document
.getElementById(
"memo"
).value,

image:
imageData

};

if(editId){

AnimeStorage.update(
editId,
anime
);

editId = null;

}else{

AnimeStorage.add(
anime
);

}

clearForm();
render();

}

function clearForm(){

document
.querySelectorAll(
"input,textarea"
)
.forEach(el=>{

if(
el.type!=="file"
){

el.value="";

}

});

document
.getElementById(
"preview"
).src="";

currentRating=0;

updateStars();

imageData="";

}

function render(){

let anime =
AnimeStorage.getAll();

const search =
document
.getElementById(
"searchInput"
)
.value
.toLowerCase();

const status =
document
.getElementById(
"filterStatus"
).value;

anime = anime.filter(a=>{

const titleMatch =
a.title
.toLowerCase()
.includes(search);

const statusMatch =
!status ||
a.status===status;

return titleMatch &&
statusMatch;

});

anime.sort(
(a,b)=>
b.lastViewed -
a.lastViewed
);

const grid =
document
.getElementById(
"animeGrid"
);

grid.innerHTML="";

anime.forEach(item=>{

grid.innerHTML += `

<div class="card">

<img
src="${
item.image ||
'https://via.placeholder.com/300x420'
}"
style="
width:100%;
height:250px;
object-fit:cover;
border-radius:15px;
">

<h2>
${item.title}
</h2>

<p>
${item.genre}
</p>

<p>
${item.year}
年
</p>

<p>

${item.currentEpisode}
/

${item.totalEpisodes}
話

</p>

<div class="
badge
${item.status}
">

${
item.status==="watching"
? "視聴中"
: item.status==="completed"
? "完走"
: "保留"
}

</div>

<p>
⭐
${item.rating}
/5
</p>

<p>
${item.memo}
</p>

<div class="card-actions">

<button onclick="recordEpisode(${item.id})">

📅 視聴記録

</button>
編集

</button>

<button
onclick="
deleteAnime(
${item.id}
)
">

削除

</button>

</div>

</div>

`;

});

}

function editAnime(id){

const anime =
AnimeStorage
.getAll()
.find(
a=>a.id===id
);

if(!anime) return;

editId=id;

title.value=
anime.title;

genre.value=
anime.genre;

year.value=
anime.year;

totalEpisodes.value=
anime.totalEpisodes;

currentEpisode.value=
anime.currentEpisode;

status.value=
anime.status;

memo.value=
anime.memo;

imageData=
anime.image;

preview.src=
anime.image;

currentRating=
anime.rating;

updateStars();

}

function deleteAnime(id){

if(
confirm(
"削除しますか？"
)
){

AnimeStorage.delete(
id
);

render();

}

}

searchInput.oninput=
render;

filterStatus.onchange=
render;

render();
function recordWatch(id){

const anime =
AnimeStorage
.getAll()
.find(a=>a.id===id);

if(!anime) return;

const today =
new Date();

const dateKey =
`${today.getFullYear()}-${
today.getMonth()+1
}-${today.getDate()}`;

const history =
JSON.parse(
localStorage.getItem(
"watchHistory"
)
) || [];

history.push({

id:Date.now(),

animeId:id,

title:anime.title,

episode:anime.currentEpisode,

date:dateKey

});

localStorage.setItem(
"watchHistory",
JSON.stringify(history)
);

alert(
"カレンダーへ記録しました"
);

}