const myText = document.getElementById("text-to-change");
const myButton = document.getElementById("race-btn");
const counterText = document.getElementById("counter-text");
const rebirthContainer = document.getElementById("rebirth-container");

const rebirthTitle = document.createElement("h3");
rebirthTitle.textContent = "Доступно улучшение!";
rebirthTitle.style.color = "#ffffff";
rebirthTitle.style.margin = "0 0 10px 0";
rebirthTitle.style.fontFamily = "sans-serif";

const rebirthBtn = document.createElement("button");

rebirthContainer.innerHTML = ""; 
rebirthContainer.appendChild(rebirthTitle);
rebirthContainer.appendChild(rebirthBtn);

let count = Number(localStorage.getItem('userClicks')) || 0;
let rebirths = Number(localStorage.getItem('userRebirths')) || 0;

// Формулы баланса
let clickPower = 1 + rebirths * 0.5; 
let rebirthPrice = 100 + rebirths * 10; 

function updateUI() {

    counterText.textContent = "Кнопка нажата: " + count.toFixed(1) + " раз (Перерождений: " + rebirths + ")";
    
    rebirthBtn.textContent = " Переродиться (Цена: " + rebirthPrice + ")";
    
    if (count >= rebirthPrice) {
        rebirthContainer.style.display = "flex"; 
    } else {
        rebirthContainer.style.display = "none"; 
    }
}

myText.textContent = "Текущая сила клика: +" + clickPower.toFixed(1);

myButton.addEventListener("click", function() {
    const randomBonus = Math.floor(Math.random() * 6);
    count = count + clickPower + randomBonus; 
    
    localStorage.setItem('userClicks', count);
    updateUI();
    
    myText.textContent = "Сила клика: +" + clickPower.toFixed(1) + " (Бонус: +" + randomBonus + "!)";
});

rebirthBtn.addEventListener("click", function() {
    if (count >= rebirthPrice) {
        count = 0; 
        rebirths = rebirths + 1; 
        
        clickPower = 1 + rebirths * 0.5;
        rebirthPrice = 100 + rebirths * 10; 
        
        localStorage.setItem('userClicks', count);
        localStorage.setItem('userRebirths', rebirths);
        
        updateUI();
        
        myText.textContent = "✨ Перерождение произошло! Сила клика теперь: +" + clickPower.toFixed(1);
    }
});