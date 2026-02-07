console.log('lets run js');
let currentsong = new Audio();
let songs;
let inverted = false;
function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(remainingSeconds).padStart(2, '0');

    return `${formattedMinutes}:${formattedSeconds}`;
}
function downloadFile(url, filename) {
    const a = document.createElement("a");
    a.href = url;               // file URL
    a.download = filename;      // name for the downloaded file
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}


async function getSongs() {
    let a = await fetch("http://127.0.0.1:3000/songs/")
    let response = await a.text();
    console.log(response);
    let div = document.createElement('div');
    div.innerHTML = response;
    let as = div.getElementsByTagName('a');
    // console.log(as);
    let songs = []
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith('.mp3')) {
            songs.push(element.href.split("%5Csongs%5C")[1]);
        }


    }
    return songs
}

const playmusic = (track) => {
    currentsong.src = "/songs/" + track
    currentsong.play();
    play.src = "pause.svg"
    let displayName = track.replaceAll("%20", " ")

    document.querySelector('.songinfo').innerHTML = displayName
    document.querySelector('.songtime').innerHTML = "00:00/00:00"
    document.querySelector('.playbar').style.display = "inline";
}

async function main() {

    songs = await getSongs()

    console.log(songs);

    let songul = document.querySelector(".songlist").getElementsByTagName('ul')[0];
    for (const song of songs) {

        songul.innerHTML += `
<li>
  <div class="song-card" data-song="${song}">
    <!-- Left SVG -->
    <img src="musiccard.svg" alt="">

    <!-- Song name -->
    <div class="song-name">${song.replaceAll("%20", " ")} </div>

    <!-- Play Now text -->
   

    <!-- Play button (right side) -->
    <div class="play-btn">
      <img src="cardplay.svg" alt="">
    </div>
  </div>
</li>
`

    }
    Array.from(document.querySelector(".songlist").getElementsByTagName('li')).forEach(e => {
        e.addEventListener('click', element => {

            let song = e.querySelector('.song-card').dataset.song;

            playmusic(song);


        });
    });

    play.addEventListener('click', () => {
        if (currentsong.paused) {
            play.src = "pause.svg"
            currentsong.play();

        }
        else {
            play.src = "play.svg"
            currentsong.pause();

        }
    })
    document.addEventListener('keydown', function (event) {
        // Check for spacebar (key code or key name)
        if (event.code === "Space" || event.key === " ") {
            event.preventDefault(); // Prevent page scroll when pressing space
            // console.log("Spacebar pressed!");

            // Your custom action here
            // e.g., toggle play/pause for a song
            if (currentsong.paused) {
                currentsong.play();
                play.src = "pause.svg"
            } else {
                currentsong.pause();
                play.src = "play.svg"
            }
        }
    });

    currentsong.addEventListener('timeupdate', () => {
        document.querySelector(".songtime").innerHTML = `${secondsToMinutesSeconds(currentsong.currentTime)} / ${secondsToMinutesSeconds(currentsong.duration)}`
        document.querySelector(".circle").style.left = (currentsong.currentTime / currentsong.duration) * 100 + "%";



    })
    Array.from(document.getElementsByClassName('download')).forEach(e => {
        e.addEventListener('click', () => {
            // Get current song URL
            let url = currentsong.src;

            // Extract just the file name (after last "/")
            let filename = url.substring(url.lastIndexOf("/") + 1);
            filename = decodeURIComponent(filename);
            // Trigger download
            downloadFile(url, filename);

            e.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none">
  <!-- Circle -->
  <path d="M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" 
        stroke="lightgreen" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
        stroke-dasharray="69" stroke-dashoffset="69">
    <animate attributeName="stroke-dashoffset" from="69" to="0" dur="1.5s" fill="freeze"/>
  </path>

  <!-- Download arrow -->
  <path d="M16 12.5C16 12.5 13.054 16.4999 12 16.4999C10.9459 16.4999 8 12.4999 8 12.4999M12 15.9999V7.49994" 
        stroke="lightgreen" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <animateTransform attributeName="transform" type="translate" values="0 -2; 0 2; 0 -2" dur="1.5s" repeatCount="indefinite"/>
  </path>
</svg>

<div style="color: lightgreen;">Downloading...</div>     `

                ;
        });


        document.querySelector(".seekbar").addEventListener('click', (e) => {
            let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
            // currentsong.currentTime = percent * currentsong.duration;
            document.querySelector('.circle').style.left = percent + "%";
            currentsong.currentTime = ((currentsong.duration) * percent) / 100;

        });
        prev.addEventListener('click', () => {
            let index = songs.indexOf(currentsong.src.split("/songs/").slice(-1)[0]);
            if (index - 1 >= 0) {
                playmusic(songs[index - 1])
            }
        })
        next.addEventListener('click', () => {
            let index = songs.indexOf(currentsong.src.split("/songs/").slice(-1)[0]);
            if (index + 1 > length) {
                playmusic(songs[index + 1])
            }

        })
        // At the very end of your JS file (AFTER main();)
        document.getElementById("invertBtn").addEventListener("click", () => {
            inverted = !inverted;
            if (inverted) {
                document.body.style.filter = "invert(1)";
                // !`<img src="https://i.scdn.co/image/ab67616d00001e026b01530825529db0bee75515" alt="">`
            } else {
                document.body.style.filter = "invert(0)";
            }
        });
        document.querySelector('.hamburger').addEventListener('click', () => {
            document.querySelector('.left').style.left = '0%';
        })
        document.querySelector('.close').addEventListener('click', () => {
            document.querySelector('.left').style.left = '-100%';
        })
    });

}
main();