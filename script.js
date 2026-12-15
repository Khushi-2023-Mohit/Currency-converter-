const Base_URL="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";
const dropdowns=document.querySelectorAll(".dropdown select");
const btn=document.querySelector("form button");
const fromCurr=document.querySelector(".from select");
const toCurr=document.querySelector(".to select");
const msg=document.querySelector(".msg");



  for (let select of dropdowns) {
  for (currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = countryNames[currCode] || currCode;
    newOption.value = currCode;
    if (select.name === "from" && currCode === "USA") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "IND") {
      newOption.selected = "selected";
    }
    select.append(newOption);
  }
  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}



const updateExchangeRate = async () => {
  try {
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if (amtVal === "" || amtVal < 1) {
      amtVal = 1;
      amount.value = "1";
    }

    if (typeof countryToCurrency === "undefined") {
      msg.innerText = "Error: countryToCurrency not found in Codes.js";
      return;
    }
    const fromCode = countryToCurrency[fromCurr.value]?.toLowerCase();
    const toCode = countryToCurrency[toCurr.value]?.toLowerCase();
    if (!fromCode || !toCode) {
      msg.innerText = "Error: Currency not supported";
      return;
    }
const URL = `${Base_URL}/${fromCode}.json`;
    let response = await fetch(URL);
    let data = await response.json();

    let rate = data[fromCode][toCode];
    let finalAmount = (amtVal * rate).toFixed(2);
    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
  } 
  catch (error) {
    msg.innerText = `Error: ${error.message}`;
  }
};


const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  if (!countryCode) return;

  let img =
    element.parentElement.querySelector("img") ||
    element.closest(".from, .to")?.querySelector("img");

  if (img) {
    let code = countryCode.toLowerCase();
    img.src = ["https:/", "flagcdn.com", "w80", code + ".png"].join("/");
  }
};


btn.addEventListener("click",(evt)=>{
  evt.preventDefault();
  updateExchangeRate();
})
  

window.addEventListener("load",()=>{
  updateExchangeRate();
})

  
 


