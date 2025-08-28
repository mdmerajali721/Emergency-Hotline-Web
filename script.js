let hearts = 0;
let coins = 100;
let coppies = 0;

// heart Moderation
const heart = document.getElementById("heart");
const heartIcons = document.querySelectorAll(".heartIcon");

for (let heartIcon of heartIcons) {
    heartIcon.addEventListener("click", function() {
        hearts++
        heart.textContent = hearts;  
    })
}


// Coin Moderation
const coin = document.getElementById("coin");
const callbtns = document.querySelectorAll(".callbtn");

for (let callbtn of callbtns) {
    callbtn.addEventListener("click", function() {
        if (coins >= 20) {
            coins -= 20;
            coin.textContent = coins;
            const sentSMS = callbtn.getAttribute("sms");
            alert(sentSMS);
        } else {
            alert ("❌ You don't have enough coins. At least 20 coins are required to make a call.");
        }
    });
}


// Coppy Moderation
const coppy = document.getElementById("coppy");
const coppybtns = document.querySelectorAll(".coppybtn");

for (let coppybtn of coppybtns) {
    coppybtn.addEventListener("click", function() {
        coppies++
        coppy.textContent = coppies;
        const sentMessage = coppybtn.getAttribute("num");
        alert(sentMessage);
    })
}



// Call history Moderation
const historyList = document.getElementById("historyList");
const clearbtn = document.getElementById("clearbtn");
const callButtons = document.querySelectorAll(".callbtn");

function getTime() {
        return new Date().toLocaleTimeString();
    }

for (let btn of callButtons) {
        btn.addEventListener("click", function () {
            let serviceName = btn.getAttribute("data-name");
            let serviceNumber = btn.getAttribute("data-number");

            
let div = document.createElement("div");
    div.className = "flex items-center justify-between bg-[#f8f8f8] mx-5 my-3 p-3 rounded-[6px]";
    div.innerHTML = `
        <div>
            <p class="hind text-black text-sm 2xl:text-lg font-semibold">${serviceName}</p>
            <p class="hind text-[#5C5C5C] text-sm 2xl:text-lg  font-medium">${serviceNumber}</p>
        </div>
        <div>
            <p class="hind text-[#5C5C5C] text-sm 2xl:text-lg font-medium">${getTime()}</p>
        </div>
        `;

        historyList.prepend(div); 
        });
    }

    clearbtn.addEventListener("click", function () {
        historyList.innerHTML = "";
    });