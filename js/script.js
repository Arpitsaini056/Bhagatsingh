// =========================================
// शहीद भगत सिंह शाखा - परासोली
// Made By Arpit
// =========================================

// ----------------------
// Live Date & Time
// ----------------------

function updateDateTime() {

    const now = new Date();

    const date = now.toLocaleDateString("hi-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });

    const time = now.toLocaleTimeString("hi-IN");

    document.getElementById("todayDate").innerHTML =
        "📅 " + date;

    document.getElementById("todayTime").innerHTML =
        "🕒 " + time;

}

setInterval(updateDateTime,1000);
updateDateTime();


// ----------------------
// Local Storage
// ----------------------

let members =
JSON.parse(localStorage.getItem("members")) || [];


// ----------------------
// Form
// ----------------------

const form =
document.getElementById("memberForm");

const table =
document.getElementById("memberTable");


// ----------------------
// Save Member
// ----------------------

form.addEventListener("submit",function(e){

e.preventDefault();

const inputs =
form.querySelectorAll("input");

const member={

id:Date.now(),

name:inputs[0].value,

father:inputs[1].value,

mobile:inputs[2].value,

dob:inputs[3].value,

village:inputs[4].value,

nagar:inputs[5].value,

basti:inputs[6].value,

dayitva:inputs[7].value,

created:new Date().toISOString()

};

members.push(member);

localStorage.setItem(
"members",
JSON.stringify(members)
);

form.reset();

showMembers();

});


// ----------------------
// Show Members
// ----------------------

function showMembers(){

table.innerHTML="";

members.forEach((m,index)=>{

table.innerHTML+=`

<tr>

<td>${index+1}</td>

<td>${m.name}</td>

<td>${m.mobile}</td>

<td>${m.dayitva}</td>

<td>

<button onclick="editMember(${m.id})">

✏️

</button>

<button onclick="deleteMember(${m.id})">

🗑️

</button>

</td>

</tr>

`;

});

document.getElementById("totalMember").innerHTML=
members.length;

}

showMembers();


// ----------------------
// Delete Rule
// ----------------------

function deleteMember(id){

const member=
members.find(x=>x.id===id);

const created=
new Date(member.created);

const today=
new Date();

const diff=

(today-created)/(1000*60*60*24);

if(diff<30){

alert("❌ 30 दिन पूरे होने से पहले डेटा हटाया नहीं जा सकता।");

return;

}

if(confirm("क्या आप डेटा हटाना चाहते हैं?")){

members=
members.filter(x=>x.id!==id);

localStorage.setItem(
"members",
JSON.stringify(members)
);

showMembers();

}

}


// ----------------------
// Edit
// ----------------------

function editMember(id){

const member=
members.find(x=>x.id===id);

const inputs=
form.querySelectorAll("input");

inputs[0].value=member.name;
inputs[1].value=member.father;
inputs[2].value=member.mobile;
inputs[3].value=member.dob;
inputs[4].value=member.village;
inputs[5].value=member.nagar;
inputs[6].value=member.basti;
inputs[7].value=member.dayitva;

members=
members.filter(x=>x.id!==id);

localStorage.setItem(
"members",
JSON.stringify(members)
);

showMembers();

}


// ----------------------
// Search
// ----------------------

const search=document.querySelector("input[type='search']");

search.addEventListener("keyup",function(){

const value=
this.value.toLowerCase();

table.innerHTML="";

members
.filter(m=>m.name.toLowerCase().includes(value))
.forEach((m,index)=>{

table.innerHTML+=`

<tr>

<td>${index+1}</td>

<td>${m.name}</td>

<td>${m.mobile}</td>

<td>${m.dayitva}</td>

<td>

<button onclick="editMember(${m.id})">

✏️

</button>

<button onclick="deleteMember(${m.id})">

🗑️

</button>

</td>

</tr>

`;

});

});


// ----------------------
// Backup
// ----------------------

document
.getElementById("backup")
.addEventListener("click",()=>{

const data=
JSON.stringify(members);

const blob=
new Blob([data],{type:"application/json"});

const a=
document.createElement("a");

a.href=
URL.createObjectURL(blob);

a.download=
"shakha-backup.json";

a.click();

});


// ----------------------
// Restore
// ----------------------

document
.getElementById("restore")
.addEventListener("click",()=>{

alert("Restore सिस्टम अगले भाग में जोड़ा जाएगा।");

});


// ----------------------
// Share Notice
// ----------------------

document
.getElementById("shareNotice")
.addEventListener("click",()=>{

const txt=
document.querySelector("textarea").value;

if(navigator.share){

navigator.share({

title:"शाखा सूचना",

text:txt

});

}else{

alert("इस डिवाइस में Share उपलब्ध नहीं है।");

}

});


// ----------------------
// Copy Notice
// ----------------------

document
.getElementById("copyNotice")
.addEventListener("click",()=>{

const txt=
document.querySelector("textarea").value;

navigator.clipboard.writeText(txt);

alert("सूचना कॉपी हो गई।");

});

// ====================================
// उपस्थिति प्रबंधन
// Made By Arpit
// ====================================

let attendance =
JSON.parse(localStorage.getItem("attendance")) || [];

const attendanceTable =
document.getElementById("attendanceTable");

const attendanceDate =
document.getElementById("attendanceDate");

attendanceDate.value =
new Date().toISOString().split("T")[0];


// ------------------------
// तालिका दिखाओ
// ------------------------

function loadAttendance(){

attendanceTable.innerHTML="";

members.forEach((m,index)=>{

attendanceTable.innerHTML+=`

<tr>

<td>${index+1}</td>

<td>${m.name}</td>

<td>

<select id="status_${m.id}">

<option value="Present">

✅ उपस्थित

</option>

<option value="Absent">

❌ अनुपस्थित

</option>

<option value="Leave">

🟡 अवकाश

</option>

</select>

</td>

</tr>

`;

});

}

loadAttendance();


// ------------------------
// सभी उपस्थित
// ------------------------

document
.getElementById("markAllPresent")
.onclick=function(){

members.forEach(m=>{

const s=
document.getElementById("status_"+m.id);

if(s){

s.value="Present";

}

});

};


// ------------------------
// सेव
// ------------------------

document
.getElementById("saveAttendance")
.onclick=function(){

const list=[];

members.forEach(m=>{

list.push({

memberId:m.id,

name:m.name,

status:
document.getElementById("status_"+m.id).value

});

});

attendance.push({

date:attendanceDate.value,

data:list

});

localStorage.setItem(

"attendance",

JSON.stringify(attendance)

);

alert("✅ उपस्थिति सफलतापूर्वक सहेज दी गई।");

updateDashboard();

};


// ------------------------
// Dashboard
// ------------------------

function updateDashboard(){

if(attendance.length==0)return;

const today=

attendance[attendance.length-1];

let present=0;

let absent=0;

today.data.forEach(x=>{

if(x.status=="Present")

present++;

if(x.status=="Absent")

absent++;

});

document.getElementById("todayPresent").innerHTML=
present;

document.getElementById("todayAbsent").innerHTML=
absent;

}

updateDashboard();