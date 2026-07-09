const BASE_URL = "https://open.er-api.com/v6/latest";

const dropdowns = document.querySelectorAll("select");
const btn = document.querySelector("button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const amount = document.querySelector(".amount input");
const exchangeBtn = document.querySelector(".exchange i");

// Populate dropdowns
for (let select of dropdowns) {
    for (let currCode in countryList) {
        let option = document.createElement("option");
        option.innerText = currCode;
        option.value = currCode;

        if (select.name === "from" && currCode === "USD") {
            option.selected = true;
        } else if (select.name === "to" && currCode === "INR") {
            option.selected = true;
        }

        select.append(option);
    }

    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
}

// Update Flag
function updateFlag(element) {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let img = element.parentElement.querySelector("img");
    img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
}

// Get Exchange Rate
async function updateExchangeRate() {

    let amtVal = amount.value;

    if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amount.value = 1;
    }

    msg.innerHTML = "🔄 Fetching latest exchange rate...";

    try {

        const URL = `${BASE_URL}/${fromCurr.value}`;

        const response = await fetch(URL);
        const data = await response.json();

        const rate = data.rates[toCurr.value];

        const finalAmount = (amtVal * rate).toFixed(2);

        msg.innerHTML =
            `<strong>${amtVal} ${fromCurr.value}</strong> =
             <strong>${finalAmount} ${toCurr.value}</strong>`;

        msg.style.opacity = "0";

        setTimeout(() => {
            msg.style.opacity = "1";
        }, 100);

    } catch (error) {

        msg.innerHTML = "❌ Unable to fetch exchange rate.";

        console.log(error);

    }

}

// Convert Button
btn.addEventListener("click", (e) => {
    e.preventDefault();
    updateExchangeRate();
});

// Swap Button
exchangeBtn.addEventListener("click", () => {

    exchangeBtn.style.transform = "rotate(180deg)";

    let temp = fromCurr.value;
    fromCurr.value = toCurr.value;
    toCurr.value = temp;

    updateFlag(fromCurr);
    updateFlag(toCurr);

    updateExchangeRate();

    setTimeout(() => {
        exchangeBtn.style.transform = "rotate(0deg)";
    }, 500);

});

// Load Default Rate
window.addEventListener("load", () => {
    updateExchangeRate();
});