// ==========================
// PAGE 1 (Index Page Logic)
// ==========================

const bubble = document.getElementById("bubbleText");
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const finalMessage = document.getElementById("finalMessage");
const clickSound = new Audio("click.mp3");
const launchSound = new Audio("launch.mp3");
const bgMusic = new Audio("music.mp3");

if (bubble && noBtn && yesBtn) {

    function typeText(text){
        bubble.innerText = "";
        let i = 0;

        function typing(){
            if(i < text.length){
                bubble.innerText += text.charAt(i);
                i++;
                setTimeout(typing, 40);
            }
        }

        typing();
    }

    typeText("Are you ready?");

    noBtn.addEventListener("click", () => {
clickSound.currentTime = 0;
clickSound.play();        
typeText("You can do it!");
    });

yesBtn.addEventListener("click", () => {
    clickSound.currentTime = 0;
    clickSound.play();

    setTimeout(() => {
        window.location.href = "map.html";
    }, 300); // small delay
});
}


// ==========================
// PAGE 2 (Map Page Logic)
// ==========================

const launchBtn = document.querySelector(".launchBtn");
const markers = document.querySelectorAll(".marker");
const path = document.getElementById("flightPath");
const plane = document.querySelector(".planeWrap"); // 👈 ADD THIS

if (launchBtn) {

    launchBtn.addEventListener("click", () => {

        launchBtn.disabled = true;
// 🔊 launch sound
launchSound.currentTime = 0;
launchSound.play();

// 🎵 start music slightly after
setTimeout(() => {
    bgMusic.currentTime = 0;
    bgMusic.play();
}, 3200);

        // 1. markers appear
        setTimeout(() => {
            markers.forEach((marker, index) => {
                setTimeout(() => {
                    marker.classList.add("show");
                }, index * 200);
            });
        }, 200);

        // 2. path appears
        setTimeout(() => {
            if (path) {
                path.classList.add("show");
            }
        }, 1000);

        // 3. plane appears
        setTimeout(() => {
            if (plane) {
                plane.classList.add("show");
            }
        }, 1600);

        // 4. plane starts flying
        setTimeout(() => {
            if (plane) {
                plane.classList.add("fly");
            }
        }, 2200);

        // ✅ 5. FINAL MESSAGE (MOVE HERE)
        setTimeout(() => {
            if(finalMessage){
                finalMessage.classList.add("show");
            }
        }, 11000);

    });

}