// ====== BIẾN ======

const passwordInput = document.getElementById("password");
const error = document.getElementById("error");
const music = document.getElementById("bgmusic");

const typing = document.getElementById("typing");
const nextBtn = document.getElementById("nextBtn");
const heartButton = document.getElementById("heartButton");

let wrongCount = 0;
let heartClick = 0;

// ====== ĐỔI TRANG ======

function hideAllPages() {

    document.querySelectorAll(".page").forEach(page => {

        page.classList.remove("active");

    });

}

function showPage(id){

    hideAllPages();

    document.getElementById(id).classList.add("active");

}

function nextPage(id){

    showPage(id);

    if(id==="page3"){

        startTyping();

    }

}

// ====== PASSWORD ======

function checkPassword(){

    const pass=passwordInput.value.trim();

    if(pass==="0811"){

        wrongCount=0;

        error.innerHTML="";

        passwordInput.value="";

        music.play().catch(()=>{});

        showPage("page1");

        setTimeout(()=>{

            showPage("page2");

        },2200);

    }

    else{

        wrongCount++;

        if(wrongCount<3){

            error.innerHTML=
            "🥺 Anh hết thương em rùi,<br>có zậy mà hỏng nhớ !!";

        }

        else{

            error.innerHTML=
            "🥺 Anh hết thương em rùi,<br>có zậy mà hỏng nhớ !!<br><br>😤 Sai nữa là khỏi mở quà,<br>thiệt thòi ráng chịu à nha !!";

        }

        passwordInput.value="";

    }

}

// ===== ENTER =====

passwordInput.addEventListener("keydown",(e)=>{

    if(e.key==="Enter"){

        checkPassword();

    }

});

// ===== GÕ CHỮ =====

function startTyping(){

const text=`Điều em mong muốn...

Em mong anh luôn khỏe.
Ăn uống đầy đủ.
Làm được công việc anh thích.
Ít đau bụng.
Ít cứng đầu.
Và...
Nghe lời em hơn, uống thuốc mỗi khi em nhắc. 😒🤣`;

typing.innerHTML="";

nextBtn.style.display="none";

let i=0;

const timer=setInterval(()=>{

typing.innerHTML+=text.charAt(i);

i++;

if(i>=text.length){

clearInterval(timer);

nextBtn.style.display="inline-block";

}

},45);

}

// ===== HEART =====

heartButton.addEventListener("click",()=>{

heartClick++;

createConfetti();

if(heartClick===1){

alert("🎁 Giờ mở hộp quà nha ❤️");

}

if(heartClick===10){

alert(`🥚 

Em không giỏi nói mấy lời sến.

Nhưng em hy vọng...

Mọi sinh nhật sau này,

anh vẫn sẽ nhớ đến em. ❤️`);

}

});

// ===== CONFETTI =====

function createConfetti(){

for(let i=0;i<40;i++){

const div=document.createElement("div");

div.style.position="fixed";

div.style.left=Math.random()*100+"vw";

div.style.top="-20px";

div.style.width="10px";

div.style.height="10px";

div.style.background=`hsl(${Math.random()*360},80%,70%)`;

div.style.borderRadius="50%";

div.style.pointerEvents="none";

div.style.transition="2.5s linear";

document.body.appendChild(div);

setTimeout(()=>{

div.style.transform=`translateY(${window.innerHeight+100}px)`;

},20);

setTimeout(()=>{

div.remove();

},2600);

}

}