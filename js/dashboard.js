/* =====================================
   Dashboard Controller
   शहीद भगत सिंह शाखा
   Made By Arpit
===================================== */



// Dashboard Load

window.addEventListener("load",()=>{


    loadDashboard();


});







async function loadDashboard(){


    try{


        // Total Swamsevak


        let swamsevak =
        await getAllData(
            "swamsevak"
        );



        let totalSwamsevak =
        document.getElementById(
            "totalSwamsevak"
        );



        if(totalSwamsevak){

            totalSwamsevak.innerHTML =
            swamsevak.length;

        }







        // Total Toli


        let toli =
        await getAllData(
            "toli"
        );



        let totalToli =
        document.getElementById(
            "totalToli"
        );



        if(totalToli){

            totalToli.innerHTML =
            toli.length;

        }









        // Reminder Count


        let reminder =
        await getAllData(
            "reminder"
        );



        let totalReminder =
        document.getElementById(
            "totalReminder"
        );



        if(totalReminder){

            totalReminder.innerHTML =
            reminder.length;

        }









        // Today Attendance


        let attendance =
        await getAllData(
            "attendance"
        );



        let today =
        new Date()
        .toLocaleDateString(
            "hi-IN"
        );



        let todayPresent =
        attendance.filter(item=>{


            return item.date===today
            &&
            item.status==="Present";


        });





        let todayAttendance =
        document.getElementById(
            "todayAttendance"
        );



        if(todayAttendance){

            todayAttendance.innerHTML =
            todayPresent.length;

        }









        // Monthly Attendance Percentage


        calculateMonthlyAttendance(
            attendance
        );




    }

    catch(error){


        console.log(
            error
        );


    }



}









function calculateMonthlyAttendance(
    attendance
){



    let box =
    document.getElementById(
        "attendancePercent"
    );



    if(!box)
    return;





    let month =
    new Date()
    .getMonth();




    let year =
    new Date()
    .getFullYear();





    let monthly =
    attendance.filter(item=>{


        let d =
        new Date(
            item.createdAt
        );



        return(
            d.getMonth()===month
            &&
            d.getFullYear()===year
        );


    });





    if(monthly.length===0){


        box.innerHTML="0%";

        return;

    }





    let present =
    monthly.filter(item=>{


        return item.status==="Present";


    }).length;





    let percent =
    Math.round(
        (present/monthly.length)*100
    );




    box.innerHTML =
    percent+"%";



}








// Refresh Dashboard Function


function refreshDashboard(){


    loadDashboard();


}