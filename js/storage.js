const STORAGE_KEY =
"animeTrackerPro";

class AnimeStorage{

static getAll(){

return JSON.parse(

localStorage.getItem(
STORAGE_KEY
)

) || [];

}

static save(data){

localStorage.setItem(

STORAGE_KEY,

JSON.stringify(data)

);

}

static add(anime){

const data =
this.getAll();

anime.id =
Date.now();

anime.lastViewed =
Date.now();

data.push(anime);

this.save(data);

}

static update(id,newData){

const data =
this.getAll();

const index =
data.findIndex(
a=>a.id===id
);

if(index !== -1){

data[index] = {

...data[index],

...newData,

lastViewed:
Date.now()

};

this.save(data);

}

}

static delete(id){

const data =
this.getAll()
.filter(
a=>a.id!==id
);

this.save(data);

}

}
// ==========================
// 視聴履歴
// ==========================

const HISTORY_KEY = "watchHistory";

class WatchHistory{

    static getAll(){

        return JSON.parse(
            localStorage.getItem(HISTORY_KEY)
        ) || [];

    }

    static save(data){

        localStorage.setItem(
            HISTORY_KEY,
            JSON.stringify(data)
        );

    }

    static add(record){

        const history = this.getAll();

        history.push({

            id:Date.now(),

            ...record

        });

        this.save(history);

    }

}