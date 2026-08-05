/* =====================================
   Main App Controller
   शहीद भगत सिंह शाखा
   Made By Arpit
===================================== */



// Page Load

window.addEventListener("load",()=>{


    // Loader Hide

    setTimeout(()=>{

        document.getElementById("loader").style.display="none";

    },1000);



    // Date Time Start

    updateDateTime();


});








// Device Date Time


function updateDateTime(){


    let date =
    new Date();



    let dateText =
    date.toLocaleDateString(
        "hi-IN",
        {
            day:"2-digit",
            month:"2-digit",
            year:"numeric"
        }
    );



    let timeText =
    date.toLocaleTimeString(
        "hi-IN",
        {
            hour:"2-digit",
            minute:"2-digit",
            second:"2-digit"
        }
    );




    let dateBox =
    document.getElementById(
        "currentDate"
    );



    let timeBox =
    document.getElementById(
        "currentTime"
    );




    if(dateBox){

        dateBox.innerHTML =
        "📅 "+dateText;

    }




    if(timeBox){

        timeBox.innerHTML =
        "🕒 "+timeText;

    }



}




// Every second update

setInterval(
    updateDateTime,
    1000
);









// Sidebar Menu


let menuBtn =
document.getElementById(
    "menuBtn"
);



let sidebar =
document.querySelector(
    ".sidebar"
);



if(menuBtn){



    menuBtn.onclick=function(){


        sidebar.classList.toggle(
            "active"
        );


    };


}









// Page Change System


let menuItems =
document.querySelectorAll(
    "[data-page]"
);




menuItems.forEach(item=>{


    item.addEventListener(
        "click",
        ()=>{


            let page =
            item.getAttribute(
                "data-page"
            );



            openPage(page);



            // Mobile sidebar close


            if(
                window.innerWidth <=768
            ){

                sidebar.classList.remove(
                    "active"
                );

            }



        }
    );


});









function openPage(page){



    let pages =
    document.querySelectorAll(
        ".page"
    );



    pages.forEach(p=>{


        p.classList.remove(
            "active-page"
        );


    });





    let selected =
    document.getElementById(
        page
    );



    if(selected){


        selected.classList.add(
            "active-page"
        );


    }







    // Active Button


    let buttons =
    document.querySelectorAll(
        "[data-page]"
    );



    buttons.forEach(btn=>{


        btn.classList.remove(
            "active"
        );


    });





    document
    .querySelectorAll(
        `[data-page="${page}"]`
    )
    .forEach(btn=>{


        btn.classList.add(
            "active"
        );


    });



}









// Auto Save App Open Time


localStorage.setItem(

    "lastOpen",

    new Date().toISOString()

);









// Check Browser Support


if(!window.indexedDB){


    alert(
        "आपका Browser Offline Database Support नहीं करता।"
    );



}
// Service Worker Register

if(
    "serviceWorker" in navigator
){

    navigator.serviceWorker.register(
        "service-worker.js"
    )
    .then(()=>{

        console.log(
            "Offline Mode Ready"
        );

    });

}
// Page open hone par data load

document.addEventListener("click",(e)=>{


    if(
        e.target.dataset.page==="attendance"
    ){

        loadAttendance();

    }



});