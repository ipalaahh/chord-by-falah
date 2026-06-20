// ======================
// DATA
// ======================

let songs = JSON.parse(
    localStorage.getItem("songs")
) || [];

let editingIndex = -1;

let scrolling = false;

let interval = null;


// ======================
// ELEMENT
// ======================

const songList =
document.getElementById("songList");

const songTitle =
document.getElementById("songTitle");

const lyricsArea =
document.getElementById("lyricsArea");

const titleInput =
document.getElementById("titleInput");

const lyricsInput =
document.getElementById("lyricsInput");

const saveButton =
document.getElementById("saveSong");

const speedSlider =
document.getElementById("speedSlider");

const speedValue =
document.getElementById("speedValue");

const toggleButton =
document.getElementById("toggleScroll");

const searchSong =
document.getElementById("searchSong");

const toast =
document.getElementById("toast");



// ======================
// TOAST
// ======================

function showToast(text){

    toast.innerText = text;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },1500);

}



// ======================
// TAMPILKAN LAGU
// ======================

function renderSongs(keyword=""){

    songList.innerHTML = "";

    songs.forEach((song,index)=>{

        if(
            !song.title
            .toLowerCase()
            .includes(
                keyword.toLowerCase()
            )
        ){
            return;
        }


        let div =
        document.createElement("div");

        div.className = "songItem";


        div.innerHTML = `

        <div class="songHeader">

            <div class="songName">

                ${song.title}

            </div>

            <div>

                <button
                class="editBtn">

                    🖊️

                </button>


                <button
                class="deleteBtn">

                    🗑️

                </button>

            </div>

        </div>

        `;



        // PILIH LAGU

        div.querySelector(".songName")
        .onclick = ()=>{

            songTitle.innerText =
            song.title;

            lyricsArea.innerText =
            song.lyrics;

            lyricsArea.scrollTop = 0;

        };



        // EDIT

        div.querySelector(".editBtn")
        .onclick = (e)=>{

            e.stopPropagation();

            editingIndex = index;

            titleInput.value =
            song.title;

            lyricsInput.value =
            song.lyrics;

            saveButton.innerText =
            "Update Lagu";

            showToast(
            "Mode edit aktif"
            );

        };



        // HAPUS

        div.querySelector(".deleteBtn")
        .onclick = (e)=>{

            e.stopPropagation();

            if(
                confirm(
                "Hapus lagu ini?"
                )
            ){

                songs.splice(index,1);

                localStorage.setItem(
                    "songs",
                    JSON.stringify(songs)
                );

                renderSongs(
                    searchSong.value
                );

                songTitle.innerText =
                "Pilih Lagu";

                lyricsArea.innerText =
                "Pilih lagu terlebih dahulu";

                showToast(
                "Lagu berhasil dihapus"
                );

            }

        };


        songList.appendChild(div);

    });

}


renderSongs();



// ======================
// SIMPAN / UPDATE
// ======================

saveButton.onclick = ()=>{

    let title =
    titleInput.value.trim();

    let lyrics =
    lyricsInput.value.trim();


    if(
        title === "" ||
        lyrics === ""
    ){

        showToast(
        "Isi judul dan lirik terlebih dahulu"
        );

        return;

    }



    // UPDATE

    if(
        editingIndex !== -1
    ){

        songs[editingIndex] = {

            title:title,

            lyrics:lyrics

        };

        editingIndex = -1;

        saveButton.innerText =
        "Simpan Lagu";

        showToast(
        "Lagu berhasil diupdate"
        );

    }


    // TAMBAH

    else{

        songs.push({

            title:title,

            lyrics:lyrics

        });

        showToast(
        "Lagu berhasil disimpan"
        );

    }



    localStorage.setItem(

        "songs",

        JSON.stringify(songs)

    );


    renderSongs(
        searchSong.value
    );


    titleInput.value = "";

    lyricsInput.value = "";

};



// ======================
// PENCARIAN
// ======================

searchSong.addEventListener(

"input",

function(){

    renderSongs(
        this.value
    );

});



// ======================
// AUTO SCROLL
// ======================

toggleButton.onclick = ()=>{

    if(!scrolling){

        scrolling = true;

        toggleButton.innerText =
        "Auto Scroll ON";

        startScroll();

    }

    else{

        scrolling = false;

        toggleButton.innerText =
        "Auto Scroll OFF";

        clearInterval(interval);

    }

};



// ======================
// START SCROLL
// ======================

function startScroll(){

    clearInterval(interval);

    let speed =
    Number(speedSlider.value);

    let delay =
    40 / speed;

    interval = setInterval(()=>{

        lyricsArea.scrollTop += 1;

    },delay);

}



// ======================
// SPEED
// ======================

speedSlider.addEventListener(

"input",

()=>{

    speedValue.innerText =
    speedSlider.value + "x";

    if(scrolling){

        startScroll();

    }

});