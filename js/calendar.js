const monthTitle =
document.getElementById(
"monthTitle"
);

const grid =
document.getElementById(
"calendarGrid"
);

let current =
new Date();

const weekday = [
"日","月","火",
"水","木","金","土"
];

function showEvents(date){

    const history =
    WatchHistory.getAll();

    const events =
    history.filter(
        h=>h.date===date
    );

    const list =
    document.getElementById(
        "selectedEvents"
    );

    if(events.length===0){

        list.innerHTML=
        "この日は記録がありません";

        return;

    }

    list.innerHTML =

    events.map(e=>`

    <div class="card">

        <h3>

        📺 ${e.title}

        </h3>

        <p>

        第${e.episode}話

        </p>

    </div>

    `).join("");

}

function getHistory(){

return JSON.parse(
localStorage.getItem(
"watchHistory"
)
) || [];

}

function saveHistory(data){

localStorage.setItem(
"watchHistory",
JSON.stringify(data)
);

}

function renderCalendar(){

grid.innerHTML="";

weekday.forEach(day=>{

grid.innerHTML += `
<div class="day-name">
${day}
</div>
`;

});

const year =
current.getFullYear();

const month =
current.getMonth();

monthTitle.textContent =
`${year}年 ${month+1}月`;

const first =
new Date(
year,
month,
1
).getDay();

const last =
new Date(
year,
month+1,
0
).getDate();

for(let i=0;i<first;i++){

grid.innerHTML +=
'<div></div>';

}

const history =
WatchHistory.getAll();

for(let day=1;day<=last;day++){

const dateKey =
`${year}-${month+1}-${day}`;

const events =
history.filter(
    h=>h.date===dateKey
);

const div =
document.createElement(
"div"
);

div.className="day";

div.innerHTML =

`
<div class="day-number">

${day}

</div>

${events.map(e=>`

<div class="event">

📺 ${e.title}

<br>

第${e.episode}話

</div>

`).join("")}

`;

div.onclick=()=>{

showEvents(dateKey);

};

grid.appendChild(div);

}

}

function showEvents(date){

const history =
getHistory();

const events =
history.filter(
e=>e.date===date
);

const area =
document.getElementById(
"selectedEvents"
);

if(events.length===0){

area.innerHTML=
"記録なし";

return;

}

area.innerHTML =
events.map(
e=>`
<div class="card">
${e.title}
(${e.episode}話)
</div>
`
).join("");

}

prevMonth.onclick=()=>{

current.setMonth(
current.getMonth()-1
);

renderCalendar();

};

nextMonth.onclick=()=>{

current.setMonth(
current.getMonth()+1
);

renderCalendar();

};

renderCalendar();