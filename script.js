// Arcade Kiosk
// YOUR CODE goes below. Run it by opening index.html in Chrome, then open the Console (F12).

// console.log("Connected!")

const player = {
    name: "Pixel Pat",
    tickets: 120,
    isPlaying: true
};
// console.log(player);
// console.log(player.name);

// console.log(document.title);
// console.log(typeof document);

const tickets = document.getElementById("tickets");
// console.log(tickets);
// console.log(typeof tickets);
// console.log(tickets.textContent);
// console.log(tickets.tagName);

// console.dir(tickets);

const statusBadge = document.querySelector(".status");
const pageTitle = document.querySelector("h1");
const topPrize = document.querySelector(".prize");
// console.log(topPrize.textContent);

const typo = document.querySelector(".status");
// console.log(typo);

//Kiosk Report
const playerName = document.querySelector("#player-name");

// console.log("=== Kiosk Report ===");
// console.log(`Page: ${document.title}`);
// console.log(`Player: ${playerName.textContent}`);
// console.log(`Tickets: ${tickets.textContent}`);
// console.log(`Status: ${status.textContent}`);
// console.log(`Top prize: ${topPrize.textContent}`);
// const coupon = document.querySelector("#coupon");
// if (coupon === null) {
//     console.error("Missing #coupon. Check the HTML");
// } else {
//     console.log(`Coupon: ${coupon.textContent}`);
// }


// Day 2 //
// console.log(pageTitle.textContent);
pageTitle.textContent = "My Arcade";

// console.log(typeof tickets.textContent);
// console.log(tickets.textContent + 10);
// console.log(Number(tickets.textContent) + 10)
tickets.textContent = Number(tickets.textContent) + 30;

statusBadge.textContent = "<strong>VIP</strong>";
statusBadge.innerHTML = "<strong>VIP</strong>";

// console.log(statusBadge.textContent);
// console.log(statusBadge.innerHTML);

// tickets.textContent("150");
// getElementById("ticket").textContent = "5";
// const tickets = document.getElementById("tickets");
// tickets.textContent = "999";
// tickets.textContent == "200";

// Prize Counter
tickets.textContent = Number(tickets.textContent) + 50;
const ticketCount = tickets.textContent;

if (ticketCount >= 200) {
    statusBadge.textContent = "Prize unlocked!";
} else {
    statusBadge.textContent = "Keep playing!";
}

topPrize.innerHTML = "<s>Giant Panda Plush</s> SOLD OUT"

// console.log(`Tickets now: ${ticketCount}`)


// Day 3 //
tickets.classList.add("highlight");
// console.log(tickets.classList.contains("highlight"));
tickets.classList.remove("highlight");
// console.log(tickets.classList.contains("highlight"));

const theme = "light";
if (theme === "light") {
    document.body.classList.add("light");
} else {
    document.body.classList.remove("light");
}

const header = document.querySelector(".kiosk-header");
const badge = document.createElement("p");
// console.log(badge);
badge.textContent = `Theme: ${theme}`;
badge.classList.add("theme-badge");
header.append(badge);

const prizeList = document.getElementById("prize-list");
const mysteryBox = document.createElement("li");
mysteryBox.textContent = "Mystery Box";
mysteryBox.classList.add("prize");
prizeList.append(mysteryBox);

tickets.setAttribute("title", "Tickets you can spend");
// console.log(tickets.getAttribute("id"));

const banner = document.getElementById("bonus-banner");
// console.log(banner.hasAttribute("hidden"));
banner.removeAttribute("hidden");
// console.log(banner.hasAttribute("hidden"));

const themeButton = document.createElement("button");
themeButton.textContent = "Switch Theme";
themeButton.setAttribute("type", "button");
themeButton.setAttribute("title", "Clicking comes next week");
themeButton.setAttribute("disabled", "");
themeButton.classList.add("theme-button");
header.append(themeButton);

// pageTitle.style.background-color = "red";
// document.body.classList.add(".light");
// document.querySelector("kiosk-header").append(badge);
// banner.removeAttribute(hidden);
// tickets.setAttribute("title");
// const error = document.createElement("p");

const candyBag = document.createElement("li");
candyBag.textContent = "Candy Bag";
candyBag.classList.add("prize");
candyBag.setAttribute("title", "Cost: 250 tickets");
prizeList.append(candyBag);

const keyChain = document.createElement("li");
keyChain.textContent = "Key Chain";
keyChain.classList.add("prize", "highlight");
keyChain.setAttribute("title", "Cost: 450 tickets, 50 tickets off!");
prizeList.append(keyChain);
banner.textContent = "LIMITED TIME: KEY CHAINS 50 TICKETS OFF!";


// Day 4 //
function sayHi() {
    console.log("Clicked!");
}
pageTitle.addEventListener("click", sayHi);

themeButton.removeAttribute("disabled");
themeButton.setAttribute("title", "Switch light and dark");

function switchTheme() {
    document.body.classList.toggle("light");
    if (document.body.classList.contains("light")) {
        badge.textContent = `Theme: light`;
    } else {
        badge.textContent = `Theme: dark`;
    }
}
themeButton.addEventListener("click", switchTheme);

function glowOn() {
    tickets.classList.add("highlight");
}
function glowOff() {
    tickets.classList.remove("highlight");
}
tickets.addEventListener("mouseover", glowOn);
tickets.addEventListener("mouseout", glowOff);

function hideBanner() {
    banner.setAttribute("hidden", "");
}
banner.addEventListener("dblclick", hideBanner);

// Ticket Machine
const playerCard = document.querySelector(".player-card");
const ticketMachine = document.createElement("button");
ticketMachine.textContent = "+10 Tickets";
ticketMachine.setAttribute("type", "button");
ticketMachine.classList.add("theme-button");
playerCard.append(ticketMachine);

function addTickets() {
    tickets.textContent = Number(tickets.textContent) + 10;
    if (Number(tickets.textContent) >= 250) {
        statusBadge.textContent = "Jackpot!";
    } else {
        statusBadge.textContent = "Keep playing!";
    }
}
ticketMachine.addEventListener("click", addTickets);


// Week 2: Day 1 //
const requestForm = document.getElementById("request-form");
const nameInput = document.getElementById("request-name");
const prizeInput = document.getElementById("request-prize");
const requestList = document.getElementById("request-list");
console.log(nameInput.value);

function sendRequest(event) {
    event.preventDefault();
    const requested = document.createElement("li");
    requested.textContent = `${nameInput.value} wants the ${prizeInput.value}`;
    requestList.append(requested);
    nameInput.value = "";
}
requestForm.addEventListener("submit", sendRequest);