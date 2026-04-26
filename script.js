const songs = [
    {name: "Pasoori", category: "pakistani", src: "songs/pasoori.mp3"},
    {name: "Afreen Afreen", category: "pakistani", src: "songs/afreen.mp3"},
    {name: "Tajdar-e-Haram", category: "pakistani", src: "songs/tajdar.mp3"},

    {name: "Kesariya", category: "indian", src: "songs/kesariya.mp3"},
    {name: "Tum Hi Ho", category: "indian", src: "songs/tumhiho.mp3"},
    {name: "Raataan Lambiyan", category: "indian", src: "songs/raataan.mp3"}
];

const playlist = document.getElementById("playlist");
const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const currentSong = document.getElementById("currentSong");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const search = document.getElementById("search");
const category = document.getElementById("category");

let index = 0;

// Load playlist
function loadSongs(filter = songs) {
    playlist.innerHTML = "";
    filter.forEach((song, i) => {
        let li = document.createElement("li");
        li.textContent = song.name;
        li.onclick = () => playSong(i);
        playlist.appendChild(li);
    });
}

// Play song
function playSong(i) {
    index = i;
    audio.src = songs[i].src;
    currentSong.textContent = songs[i].name;
    audio.play();
    playBtn.textContent = "⏸";
}

// Play / Pause
playBtn.onclick = () => {
    if (audio.paused) {
        audio.play();
        playBtn.textContent = "⏸";
    } else {
        audio.pause();
        playBtn.textContent = "▶";
    }
};

// Next / Prev
document.getElementById("next").onclick = () => {
    index = (index + 1) % songs.length;
    playSong(index);
};

document.getElementById("prev").onclick = () => {
    index = (index - 1 + songs.length) % songs.length;
    playSong(index);
};

// Progress bar
audio.ontimeupdate = () => {
    progress.value = (audio.currentTime / audio.duration) * 100;
};

progress.oninput = () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
};

// Volume
volume.value = 0.5;
audio.volume = 0.5;

volume.oninput = () => {
    audio.volume = volume.value;
};

// Search
search.oninput = () => {
    let filtered = songs.filter(song =>
        song.name.toLowerCase().includes(search.value.toLowerCase())
    );
    loadSongs(filtered);
};

// Category filter
category.onchange = () => {
    if (category.value === "all") {
        loadSongs();
    } else {
        let filtered = songs.filter(song => song.category === category.value);
        loadSongs(filtered);
    }
};

// Initialize
loadSongs();