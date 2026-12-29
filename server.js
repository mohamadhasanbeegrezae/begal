<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#080d18">
<title>بگال | دستیار هوشمند فارسی</title>

<style>
*{box-sizing:border-box}
body{margin:0;background:#080d18;color:white;font-family:Tahoma,sans-serif}
header{background:#111c2e;padding:20px;text-align:center;border-bottom:1px solid #263750}
header h2{color:#80b7ff;margin:0}
header p{color:#aab8ca;font-size:13px}
.container{max-width:750px;margin:auto;padding:15px}
.status{background:#111c2e;padding:15px;border-radius:12px;text-align:center;margin-bottom:15px}
#chat{height:48vh;overflow-y:auto;background:#0d1727;padding:12px;border-radius:14px}
.msg{padding:12px;border-radius:12px;margin:10px 0;line-height:2;white-space:pre-wrap;overflow-wrap:anywhere}
.user{background:#1b3d70;margin-left:30px}
.bot{background:#17263a;margin-right:30px}
.inputbox{display:flex;gap:8px;margin-top:12px}
input[type=text]{flex:1;min-width:0;padding:14px;background:#111c2e;border:1px solid #344963;border-radius:10px;color:white}
button{background:#2864e8;color:white;border:0;border-radius:10px;padding:12px 16px;cursor:pointer}
button:disabled{opacity:.5}
#plans{display:none;margin-top:20px;padding:18px;background:#111c2e;border-radius:15px}
.plan{border:1px solid #344963;border-radius:12px;padding:14px;margin:12px 0}
.plan h3{color:#80b7ff}
.price{color:#70e6a1;font-size:20px}
.payment{margin-top:20px;padding:16px;background:#0d1727;border-radius:12px;line-height:2.2}
.card{background:#17263a;border:1px solid #344963;border-radius:12px;padding:15px;margin:12px 0;text-align:center}
.card-number{direction:ltr;font-size:19px;font-weight:bold;color:#80b7ff;background:#0d1727;padding:12px;border-radius:8px}
.notice{color:#ffcf70;font-size:13px}
</style>
</head>

<body>
<header>
<h2>بگال | دستیار هوشمند فارسی</h2>
<p>بگال | همراه هوشمند شما</p>
</header>

<div class="container">

<div class="status">
سؤال رایگان باقی‌مانده:
<strong id="remaining">۱۰</strong>
</div>

<div id="chat">
<div class="msg bot">سلام! به بگال خوش آمدی.<br>چطور می‌توانم کمکت کنم؟</div>
</div>

<div class="inputbox">
<input id="message" type="text" placeholder="پیامت را بنویس...">
<button id="send" onclick="sendMessage()">ارسال</button>
</div>

<button onclick="newChat()" style="margin-top:12px;background:#344963">
گفت‌وگوی جدید
</button>

<section id="plans">
<h2>⭐ اشتراک بگال</h2>

<div class="plan">
<h3>اشتراک یک‌ماهه</h3>
<div class="price">۳۰۰٬۰۰۰ تومان</div>
<p>۳۰ روز اعتبار</p>
<button onclick="showPayment('یک‌ماهه - ۳۰۰٬۰۰۰ تومان')">انتخاب اشتراک</button>
</div>

<div class="plan">
<h3>اشتراک سه‌ماهه</h3>
<div class="price">۵۰۰٬۰۰۰ تومان</div>
<p>۹۰ روز اعتبار</p>
<button onclick="showPayment('سه‌ماهه - ۵۰۰٬۰۰۰ تومان')">انتخاب اشتراک</button>
</div>

<div class="plan">
<h3>اشتراک یک‌ساله</h3>
<div class="price">۱٬۵۰۰٬۰۰۰ تومان</div>
<p>۳۶۵ روز اعتبار</p>
<button onclick="showPayment('یک‌ساله - ۱٬۵۰۰٬۰۰۰ تومان')">انتخاب اشتراک</button>
</div>

<div class="payment" id="paymentBox" style="display:none">
<h2>💳 اطلاعات پرداخت بگال</h2>
<p id="selectedPlan"></p>

<div class="card">
<strong>کارت اول | بانک ملت</strong>
<p class="card-number" id="card1">6104337611209998</p>
<button onclick="copyText('card1')">کپی شماره کارت اول</button>
</div>6104337611209998

<div class="card">
<strong>کارت دوم | بانک توسعه تعاون</strong>
<p class="card-number" id="card2">5029081081078160</p>
<button onclick="copyText('card2')">کپی شماره کارت دوم</button>
</div>5029081081078160

<p>به نام: محمد حسن بیگرضایی</p>
<p class="notice">پس از پرداخت، رسید را برای مدیریت ارسال کنید.</p>
<p>روبیکا: <a href="https://rubika.ir/mohamadMBhasan" target="_blank">@mohamadMBhasan</a></p>
</div>
</section>
</div>

<script>
const FREE_LIMIT = 10;
let used = Number(localStorage.getItem("begal_used") || 0);
let historyMessages = [];

const chat = document.getElementById("chat");
const input = document.getElementById("message");
const send = document.getElementById("send");

function updateStatus(){
  const remaining = Math.max(0, FREE_LIMIT-used);
  document.getElementById("remaining").textContent = remaining;
  if(remaining === 0){
    document.getElementById("plans").style.display = "block";
  }
}

function addMessage(text, type){
  const div = document.createElement("div");
  div.className = "msg " + type;
  div.textContent = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

async function sendMessage(){
  const text = input.value.trim();
  if(!text || send.disabled) return;

  if(used >= FREE_LIMIT){
    document.getElementById("plans").style.display = "block";
    return;
  }

  addMessage(text, "user");
  input.value = "";
  send.disabled = true;

  historyMessages.push({role:"user",content:text});

  const loading = document.createElement("div");
  loading.className = "msg bot";
  loading.textContent = "بگال در حال پاسخ دادن است...";
  chat.appendChild(loading);

  try{
    const response = await fetch("/chat",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({messages:historyMessages})
    });

    const data = await response.json();

    if(!response.ok){
      throw new Error(data.error || "خطا در ارتباط با سرور");
    }

    const answer = data?.choices?.[0]?.message?.content;
    if(!answer) throw new Error("پاسخ معتبری دریافت نشد.");

    loading.textContent = answer;
    historyMessages.push({role:"assistant",content:answer});

    used++;
    localStorage.setItem("begal_used",used);
    updateStatus();

  }catch(error){
    loading.textContent = "خطا: " + error.message;
    historyMessages.pop();
  }finally{
    send.disabled = false;
    input.focus();
  }
}

function newChat(){
  historyMessages = [];
  chat.innerHTML = '<div class="msg bot">گفت‌وگوی جدید شروع شد. چطور می‌توانم کمکت کنم؟</div>';
}

function showPayment(plan){
  document.getElementById("paymentBox").style.display = "block";
  document.getElementById("selectedPlan").textContent = "اشتراک انتخاب‌شده: " + plan;
}

function copyText(id){
  const text = document.getElementById(id).textContent.trim();
  if(navigator.clipboard && window.isSecureContext){
    navigator.clipboard.writeText(text).then(()=>{
      alert("شماره کارت کپی شد ✅");
    }).catch(()=>{
      alert("کپی انجام نشد؛ شماره کارت را دستی انتخاب کن.");
    });
  }else{
    alert("شماره کارت را دستی انتخاب و کپی کن.");
  }
}

input.addEventListener("keydown",function(event){
  if(event.key === "Enter"){
    event.preventDefault();
    sendMessage();
  }
});

updateStatus();
</script>
</body>
</html>
