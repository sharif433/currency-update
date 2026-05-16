const Base_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies"

const dropdowns = document.querySelectorAll(".dropdown select");
let btn = document.querySelector("form button")
let fromcurr = document.querySelector(".from select");
let tocurr = document.querySelector(".to select");
let msg = document.querySelector(".msg");

for(let select of dropdowns){
    for (let currcodes in countryList){
        let newoption = document.createElement("option");
        newoption.innerText = currcodes;
        newoption.value = currcodes;
        if(select.name === "from"&& currcodes === "USD"){
            newoption.selected = "selected";
        }else if(select.name === "to" && currcodes === "INR"){
                newoption.selected = "selected";
            }
        select.append(newoption);
    }
    select.addEventListener("change",(evt)=>{
        updateflag(evt.target);
    })
}
    const updateexchangerate = async()=>{
        let amount = document.querySelector(".amount input");
        let amtval = amount.value;
    if(amtval === ""|| amtval < 1){
        amtval = 1;
        amount.value = "1";
    }
    const fromval = fromcurr.value.toLowerCase();
    const toval = tocurr.value.toLowerCase();
    const URL = `${Base_URL}/${fromval}.json`;
    let response = await fetch(URL);
    let data = await response.json();
    let rate = data[fromval][toval];
    let finalamount = amtval * rate;
    msg.innerText = `${amtval} ${fromcurr.value} = ${finalamount} ${tocurr.value}`

    }

const updateflag = (element) => {
    let currcodes = element.value;
    let countrycode = countryList[currcodes];
    let newsrc = `https://flagsapi.com/${countrycode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newsrc;
}
btn.addEventListener("click", async(evt) => {
    evt.preventDefault();
    updateexchangerate();
});
window.addEventListener("load",()=>{
    updateexchangerate();
});