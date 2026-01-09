// Same songs list here
const songs = [
  {
    id: 0,
    title: "Bypass",
    artist: "Girlthewoman",
    file: "../songs/Bypass.mp3",
    cover: "../images/Bypass.jpg"
  },
  {
    id: 1,
    title: "Cycles",
    artist: "laradá",
    file: "../songs/cycles..mp3",
    cover: "../images/cycles.jpg"
  },
  {
    id: 2,
    title: "Rising Moon",
    artist: "Lungelwa",
    file: "../songs/Rising Moon.mp3",
    cover: "../images/RisingMoon.jpg"
  }
];

// --- 1. Audio and DOM Elements ---

// Create the actual HTML Audio element (invisible)
const audio = new Audio();
let isPlaying = false;

// DOM Elements (from player.html)
const albumArt = document.getElementById('album-art');
const trackTitle = document.getElementById('track-title');
const trackArtist = document.getElementById('track-artist');
const playPauseBtn = document.getElementById('play-pause-btn');
const playPauseIcon = playPauseBtn.querySelector('i');
const progressBar = document.getElementById('progress-bar');
const currentTimeDisplay = document.getElementById('current-time');
const durationDisplay = document.getElementById('duration');
const playerContainer = document.getElementById("player-ui"); // Use the main container

// Utility function to format time (seconds to m:ss)
function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
}


// --- 2. Initialization and Data Loading ---

// read url → ?id=1
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

// find the song in the array
const song = songs.find(s => s.id == id);

if (!song) {
  // Graceful failure if song ID is bad
  document.body.innerHTML = "<div class='container'><p class='title'>Song not found.</p></div>";
} else {
  // Load the song details into the visual elements
  function loadSong(s) {
    // 1. Update HTML elements with song data
    albumArt.src = s.cover;
    trackTitle.textContent = s.title;
    trackArtist.textContent = s.artist;

    // 2. Set the audio source
    audio.src = s.file;
    audio.load(); // Load the audio file
    
    // Reset player state
    isPlaying = false;
    playPauseIcon.className = 'fas fa-play';
    progressBar.value = 0;
    currentTimeDisplay.textContent = '0:00';
  }
  
  loadSong(song);

  // --- 3. Playback Controls ---

  function playTrack() {
    audio.play();
    isPlaying = true;
    playPauseIcon.className = 'fas fa-pause'; // Change icon to pause
  }

  function pauseTrack() {
    audio.pause();
    isPlaying = false;
    playPauseIcon.className = 'fas fa-play'; // Change icon to play
  }

  // Handle Play/Pause button click
  playPauseBtn.addEventListener('click', () => {
    if (isPlaying) {
      pauseTrack();
    } else {
      playTrack();
    }
  });

  // --- 4. Progress and Time Synchronization ---

  // Event fires when metadata (like duration) is loaded
  audio.addEventListener('loadedmetadata', () => {
    const duration = audio.duration;
    durationDisplay.textContent = formatTime(duration);
    progressBar.max = duration;
  });

  // Event fires constantly during playback
  audio.addEventListener('timeupdate', () => {
    const currentTime = audio.currentTime;
    
    // Update progress bar
    progressBar.value = currentTime;
    
    // Update current time display
    currentTimeDisplay.textContent = formatTime(currentTime);
  });
  
  // Event fires when the song ends
  audio.addEventListener('ended', () => {
    pauseTrack(); // Stop playing
    audio.currentTime = 0; // Rewind
  });

  // --- 5. Seek Functionality (User Interaction with Progress Bar) ---
  
  // Update audio time when user drags the progress bar
  progressBar.addEventListener('input', () => {
    // Get the value from the custom range input
    const seekTime = progressBar.value;
    
    // Set the audio's current time to the seek time
    audio.currentTime = seekTime;
    
    // Optionally, pause while seeking for precision, then resume:
    if (isPlaying) {
        // audio.pause(); // uncomment if you want it to pause during seek
    }
  });

  // Play immediately when the page loads (optional, for testing)
  // playTrack(); 
}