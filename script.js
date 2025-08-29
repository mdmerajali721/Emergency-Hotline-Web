let hearts = 0;
let coins = 100;
let coppies = 0;

// Heart Moderation
const heart = document.getElementById("heart");
const heartIcons = document.querySelectorAll(".heartIcon");

for (let heartIcon of heartIcons) {
    heartIcon.addEventListener("click", function() {
        hearts++;
        heart.textContent = hearts;  
    });
}

// Coin & Call Moderation
const coin = document.getElementById("coin");
const callbtns = document.querySelectorAll(".callbtn");
const historyList = document.getElementById("historyList");

function getTime() {
    return new Date().toLocaleTimeString();
}

for (let callbtn of callbtns) {
    callbtn.addEventListener("click", function() {
        if (coins >= 20) {
            coins -= 20;
            coin.textContent = coins;

            const sentSMS = callbtn.getAttribute("sms");
            alert(sentSMS);

            let serviceName = callbtn.getAttribute("data-name");
            let serviceNumber = callbtn.getAttribute("data-number");

            let div = document.createElement("div");
            div.className = "flex items-center justify-between bg-[#f8f8f8] mx-4 my-3 p-2 rounded";
            div.innerHTML = `
                <div>
                    <p class="hind text-black text-sm 2xl:text-lg font-semibold">${serviceName}</p>
                    <p class="hind text-[#5C5C5C] text-sm 2xl:text-lg font-medium">${serviceNumber}</p>
                </div>
                <div>
                    <p class="hind text-[#5C5C5C] text-sm 2xl:text-lg font-medium">${getTime()}</p>
                </div>
            `;
            historyList.prepend(div);
        } else {
            alert("❌ You don't have enough coins. At least 20 coins are required to make a call.");
        }
    });
}

// Clear Call History Moderation
const clearbtn = document.getElementById("clearbtn");
clearbtn.addEventListener("click", function() {
    historyList.innerHTML = "";
});

// Coppy Moderation
const coppy = document.getElementById("coppy");
const coppybtns = document.querySelectorAll(".coppybtn");

for (let coppybtn of coppybtns) {
    coppybtn.addEventListener("click", function() {
        coppies++;
        coppy.textContent = coppies;
        const coppyNum = coppybtn.getAttribute("num");
        navigator.clipboard.writeText(coppyNum).then(() => {
            alert(`Number Coppied: ${coppyNum}`);
        });
    });
}