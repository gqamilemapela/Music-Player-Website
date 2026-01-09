// Your real songs data (kept the same)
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

const container = document.getElementById("song-list");

// Clear existing content just in case
container.innerHTML = ''; 

songs.forEach(song => {
  // 1. Create the list item (li) which acts as the clickable card
  const listItem = document.createElement("li");
  
  // Set the primary styling class
  listItem.classList.add("song-item");

  // 2. Create the clickable anchor tag (a) inside the li
  const cardLink = document.createElement("a");
  
  // This is where you pass the ID to the player page
  cardLink.href = `player.html?id=${song.id}`;
  
  // Apply a class for styling if needed, or rely on the parent <li> styles
  cardLink.style.textDecoration = 'none'; // Remove underline for the link
  cardLink.style.color = 'inherit'; // Inherit color from the parent <li>

  // 3. Construct the inner HTML using the structure defined in the CSS section
  cardLink.innerHTML = `
    <div class="song-info">
      <span class="song-title">${song.title}</span>
      <span class="song-artist">${song.artist}</span>
    </div>
    <i class="fas fa-play play-icon"></i>
  `;

  // Append the link to the list item
  listItem.appendChild(cardLink);
  
  // Append the fully constructed list item to the main container (the <ul>)
  container.appendChild(listItem);
});