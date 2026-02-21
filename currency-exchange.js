const baseUrl="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

let dropSelect=document.querySelectorAll(".dropdown select");
let button=document.querySelector("button");
let fromCurrency=document.querySelector(".from select");
let toCurrency=document.querySelector(".to select");
let msg=document.querySelector(".msg");

for(let select of dropSelect){
    for(let currCode in countryList){
        console.log(currCode);
        let newOption=document.createElement("option");
        newOption.innerText=currCode;
        newOption.value=currCode;
        if(select.name==="from" && currCode==="USD"){
            newOption.selected="selected";
        }
        else{
            if(select.name==="to" && currCode==="PKR"){
                newOption.selected="selected";
            }
        }
        select.append(newOption);
    }
    select.addEventListener("change",(evt)=>{
        updateFlag(evt.target);
    });
};

const updateFlag=(element)=>{
    let currCode=element.value;
    let countryCode=countryList[currCode];
    let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
    let img=element.parentElement.querySelector("img");
    img.src=newSrc;
};

const updateExchangeRate= async()=>{
    let amount=document.querySelector("input");
    let amountVal=Number(amount.value);
    console.log(amountVal);
    if(!amountVal|| amountVal<1){
        amountVal= 1;
        amount.value="1";
    }
    // console.log(fromCurrency.value, toCurrency.value);
    const URL=`${baseUrl}/${fromCurrency.value.toLowerCase()}.json`;
    let response= await fetch(URL);
    let data= await response.json();
    console.log(data);
    // base currency object
    let baseObj=data[fromCurrency.value.toLowerCase()];
    // target currency object
    let rate=baseObj[toCurrency.value.toLowerCase()];

    let finalAmount= amountVal *rate;
    msg.innerText=`${amountVal} ${fromCurrency.value} = ${finalAmount} ${toCurrency.value} `;
};

button.addEventListener("click",(evt)=>{
    evt.preventDefault();
    updateExchangeRate();
});

window.addEventListener("load",()=>{
    updateExchangeRate();
})