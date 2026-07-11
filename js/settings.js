const exportBtn =
document.getElementById(
"exportBtn"
);

const importBtn =
document.getElementById(
"importBtn"
);

const themeBtn =
document.getElementById(
"themeBtn"
);

const deleteAllBtn =
document.getElementById(
"deleteAllBtn"
);

exportBtn.onclick = ()=>{

const data =
AnimeStorage.getAll();

const blob =
new Blob(
[
JSON.stringify(
data,
null,
2
)
],
{
type:
"application/json"
}
);

const a =
document.createElement("a");

a.href =
URL.createObjectURL(
blob
);

a.download =
"anime-backup.json";

a.click();

};

importBtn.onclick = ()=>{

const file =
document
.getElementById(
"importFile"
)
.files[0];

if(!file){

alert(
"ファイルを選択してください"
);

return;

}

const reader =
new FileReader();

reader.onload = ()=>{

try{

const data =
JSON.parse(
reader.result
);

AnimeStorage.save(
data
);

alert(
"復元完了"
);

}catch{

alert(
"読み込み失敗"
);

}

};

reader.readAsText(file);

};

themeBtn.onclick = ()=>{

document.body
.classList.toggle(
"light-theme"
);

localStorage.setItem(
"theme",
document.body
.classList.contains(
"light-theme"
)
?
"light"
:
"dark"
);

};

if(
localStorage.getItem(
"theme"
)==="light"
){

document.body
.classList.add(
"light-theme"
);

}

deleteAllBtn.onclick = ()=>{

if(
confirm(
"本当に削除しますか？"
)
){

localStorage.clear();

location.reload();

}

};