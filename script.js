const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const mysteryBtn = document.getElementById("mysteryBtn");
const randomBtn = document.getElementById("randomBtn");
const viewer = document.getElementById("viewer");
const viewImg = document.getElementById("viewImg");
const closeViewer = document.getElementById("closeViewer");
const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");

/* MUSIC */
musicToggle.onclick = () => {
  if(bgMusic.paused){
    bgMusic.play();
  }else{
    bgMusic.pause();
  }
};

/* FULLSCREEN IMAGE VIEW */
document.querySelectorAll(".photo").forEach(img=>{
  img.onclick=()=>{
    viewer.style.display="flex";
    viewImg.src=img.src;
  }
});

closeViewer.onclick=()=>{
  viewer.style.display="none";
};

/* RANDOM BACKGROUND */
randomBtn.onclick=()=>{
  const colors=[
    "linear-gradient(135deg,#ff758c,#ff7eb3)",
    "linear-gradient(135deg,#43cea2,#185a9d)",
    "linear-gradient(135deg,#ff9966,#ff5e62)",
    "linear-gradient(135deg,#7f00ff,#e100ff)",
    "linear-gradient(135deg,#f7971e,#ffd200)"
  ];
  document.body.style.background=
    colors[Math.floor(Math.random()*colors.length)];
};

/* UNLOCK SECRET */
mysteryBtn.onclick=()=>{
  let year=prompt("What year are you now? 😏");
  if(year){
    popup.style.display="flex";
    document.getElementById("secretText").innerHTML=`
      <span class="highlight">WOAH</span> 😳<br><br>
      You're <span class="highlight">OLD ENOUGH TO BE MINE</span> bitaw 🤭<br><br>
      <span class="highlight">JWK HAHAHA 😂🎉</span>
    `;
  }
};

closePopup.onclick=()=>{
  popup.style.display="none";
};