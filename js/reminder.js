/* =====================================
   Reminder Management
   शहीद भगत सिंह शाखा
   Made By Arpit
===================================== */



// Save Reminder

async function saveReminder(){


    let title =
    document.getElementById(
        "reminderTitle"
    ).value;



    let date =
    document.getElementById(
        "reminderDate"
    ).value;



    let time =
    document.getElementById(
        "reminderTime"
    ).value;





    if(title===""){


        alert(
            "रिमाइंडर का नाम डालें"
        );


        return;


    }







    let reminderData = {


        title:title,


        date:date,


        time:time,


        completed:false,


        createdAt:
        new Date()
        .toISOString()


    };







    await addData(
        "reminder",
        reminderData
    );



    alert(
        "रिमाइंडर सेव हो गया"
    );



    loadDashboard();


}









// Load Reminder List


async function loadReminderList(){



    let reminders =
    await getAllData(
        "reminder"
    );



    let box =
    document.getElementById(
        "reminderList"
    );



    if(!box)
    return;




    box.innerHTML="";






    reminders.forEach(item=>{


        box.innerHTML +=`


        <div class="reminder-card">


            <h3>
            🔔 ${item.title}
            </h3>



            <p>

            📅 ${item.date}

            </p>



            <p>

            🕒 ${item.time}

            </p>



            <button onclick="completeReminder(${item.id})">

            ✔ पूरा हुआ

            </button>



            <button onclick="deleteReminder(${item.id})">

            Delete

            </button>



        </div>


        `;


    });



}









// Complete Reminder


async function completeReminder(id){



    let list =
    await getAllData(
        "reminder"
    );



    let item =
    list.find(
        x=>x.id===id
    );



    if(!item)
    return;




    item.completed=true;



    await updateData(
        "reminder",
        item
    );



    alert(
        "रिमाइंडर पूरा किया गया"
    );



}









// Delete Reminder


async function deleteReminder(id){



    let list =
    await getAllData(
        "reminder"
    );



    let item =
    list.find(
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
    (today-created)/
    (1000*60*60*24);






    if(days < 30){


        alert(
            "❌ 30 दिन से पहले Reminder Delete नहीं कर सकते"
        );


        return;


    }





    await deleteData(
        "reminder",
        id
    );



    alert(
        "Reminder Delete हो गया"
    );



    loadDashboard();


}









// Today's Reminder


async function todayReminder(){


    let list =
    await getAllData(
        "reminder"
    );



    let today =
    new Date()
    .toLocaleDateString(
        "hi-IN"
    );



    return list.filter(item=>{


        return item.date===today;


    });



}









// Offline Notification Check


function reminderChecker(){



    setInterval(async()=>{



        let data =
        await getAllData(
            "reminder"
        );




        let now =
        new Date();



        data.forEach(item=>{



            let reminderTime =
            new Date(
                item.date+" "+item.time
            );



            if(
                now.getTime()
                >=
                reminderTime.getTime()
                &&
                item.completed===false
            ){



                console.log(
                    "Reminder:",
                    item.title
                );


            }



        });



    },60000);



}



reminderChecker();
// Auto Load Reminder


window.addEventListener("load",()=>{


    loadReminderList();


});