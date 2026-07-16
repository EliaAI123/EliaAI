// ==========================
// Elia AI Script V1
// ==========================


const chat = document.getElementById("chat");
const input = document.getElementById("message");


// ==========================
// SEND MESSAGE
// ==========================


function send(){


    let text = input.value.trim();


    if(text === ""){
        return;
    }



    // نمایش پیام کاربر

    addMessage(text,"user-message");



    input.value="";



    // پاسخ موقت AI

    setTimeout(()=>{


        typeMessage(
        "من هنوز به سرور اصلی متصل نشده‌ام، اما به زودی با قدرت Gemma و حافظه اختصاصی Elia AI کار خواهم کرد 🤖",
        "ai-message"
        );


    },700);



}



// ==========================
// ADD MESSAGE
// ==========================


function addMessage(text,className){


    let div=document.createElement("div");


    div.className=className;


    div.innerText=text;


    chat.appendChild(div);



    chat.scrollTop=chat.scrollHeight;


}



// ==========================
// AI TYPING EFFECT
// ==========================


function typeMessage(text,className){


    let div=document.createElement("div");


    div.className=className;


    chat.appendChild(div);



    let index=0;



    let timer=setInterval(()=>{


        div.innerText += text[index];


        index++;



        chat.scrollTop=chat.scrollHeight;



        if(index>=text.length){


            clearInterval(timer);


        }



    },35);



}



// ==========================
// ENTER KEY
// ==========================


input.addEventListener("keydown",(e)=>{


    if(e.key==="Enter"){

        send();

    }


});



// ==========================
// MENU
// ==========================


const menuBtn=document.querySelector(".menu-btn");

const menu=document.querySelector(".menu");



menuBtn.addEventListener("click",()=>{


    if(menu.style.right==="0px"){


        menu.style.right="-320px";


    }else{


        menu.style.right="0px";


    }


});



// ==========================
// START MESSAGE
// ==========================


console.log("Elia AI Interface Loaded Successfully 🤖");
