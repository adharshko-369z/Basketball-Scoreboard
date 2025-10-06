let homeCountEl = document.getElementById("home-count-el")
let guestCountEl = document.getElementById("guest-count-el")
const increment1HBtn = document.getElementById("increment1H-btn")
const increment2HBtn = document.getElementById("increment2H-btn")
const increment3HBtn = document.getElementById("increment3H-btn")
const increment1GBtn = document.getElementById("increment1G-btn")
const increment2GBtn = document.getElementById("increment2G-btn")
const increment3GBtn = document.getElementById("increment3G-btn")
const newGameBtn = document.getElementById("newgame-btn")



// HomeButtons
let count = 0
increment1HBtn.addEventListener("click", function (){
    count += 1
    homeCountEl.textContent = count
})

increment2HBtn.addEventListener("click", function (){
    count += 2
    homeCountEl.textContent = count
})

increment3HBtn.addEventListener("click", function (){
    count += 3
    homeCountEl.textContent = count
})

// GuestButtons
let guestCount=0
increment1GBtn.addEventListener("click", function (){
    guestCount += 1
    guestCountEl.textContent = guestCount
})

increment2GBtn.addEventListener("click", function (){
    guestCount += 2
    guestCountEl.textContent = guestCount
})

increment3GBtn.addEventListener("click", function (){
    guestCount += 3
    guestCountEl.textContent = guestCount
})

//newgame button
newGameBtn.addEventListener("click", function(){
    count = 0
    guestCount = 0
    homeCountEl.textContent = count
    guestCountEl.textContent = guestCount
})
