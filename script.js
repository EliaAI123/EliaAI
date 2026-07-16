function sendMessage(){

    let input = document.getElementById("user-input");
    let text = input.value;

    if(text === "") return;

    let chat = document.getElementById("chat-box");

    chat.innerHTML += `
    <div class="message user">
        ${text}
    </div>
    `;

    input.value = "";

    setTimeout(()=>{

        chat.innerHTML += `
        <div class="message ai">
            در حال اتصال به Elia AI...
        </div>
        `;

        chat.scrollTop = chat.scrollHeight;

    },500);

}
