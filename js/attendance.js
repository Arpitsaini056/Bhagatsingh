/* =====================================
   Attendance Management
   शहीद भगत सिंह शाखा
   Made By Arpit
===================================== */



// Save Attendance

async function saveAttendance(memberId, status){


    let attendanceData = {


        memberId: memberId,


        status: status,


        date:
        new Date()
        .toLocaleDateString("hi-IN"),



        time:
        new Date()
        .toLocaleTimeString("hi-IN"),



        createdAt:
        new Date()
        .toISOString()


    };



    await addData(
        "attendance",
        attendanceData
    );



    alert(
        "उपस्थिति सेव हो गई"
    );



    loadDashboard();


}







// Mark Present


function markPresent(id){


    saveAttendance(
        id,
        "Present"
    );


}








// Mark Absent


function markAbsent(id){


    saveAttendance(
        id,
        "Absent"
    );


}









// Mark Late


function markLate(id){


    saveAttendance(
        id,
        "Late"
    );


}









// Load Attendance List


async function loadAttendance(){


    let members =
    await getAllData(
        "swamsevak"
    );



    let box =
    document.getElementById(
        "attendanceList"
    );



    if(!box)
    return;




    box.innerHTML="";





    members.forEach(member=>{



        box.innerHTML += `


        <div class="attendance-card">


            <h3>
            ${member.name}
            </h3>


            <p>
            📱 ${member.mobile}
            </p>


            <button onclick="markPresent(${member.id})">

            ✅ उपस्थित

            </button>



            <button onclick="markAbsent(${member.id})">

            ❌ अनुपस्थित

            </button>



            <button onclick="markLate(${member.id})">

            ⏰ देर से

            </button>



        </div>


        `;



    });



}









// Attendance History


async function attendanceHistory(){



    let data =
    await getAllData(
        "attendance"
    );



    console.log(
        "Attendance History",
        data
    );



    return data;


}








// Delete Attendance

async function deleteAttendance(id){



    let all =
    await getAllData(
        "attendance"
    );



    let item =
    all.find(
        x=>x.id===id
    );



    if(!item)
    return;





    let created =
    new Date(
        item.createdAt
    );



    let today =
    new Date();





    let days =
    (today-created) /
    (1000*60*60*24);





    if(days<30){


        alert(
            "❌ 30 दिन से पहले Attendance Delete नहीं कर सकते"
        );


        return;


    }




    await deleteData(
        "attendance",
        id
    );



    alert(
        "Attendance Delete हो गई"
    );



    loadDashboard();


}









// Today's Present Count


async function todayPresentCount(){


    let data =
    await getAllData(
        "attendance"
    );



    let today =
    new Date()
    .toLocaleDateString(
        "hi-IN"
    );



    return data.filter(item=>{


        return item.date===today
        &&
        item.status==="Present";


    }).length;



}
