/* =====================================
   Toli Management
   शहीद भगत सिंह शाखा
   Made By Arpit
===================================== */



let editToliId = null;





// Save Toli

async function saveToli(){



    let name =
    document.getElementById(
        "toliName"
    ).value;



    let pramukh =
    document.getElementById(
        "toliPramukh"
    ).value;



    let sahPramukh =
    document.getElementById(
        "toliSahPramukh"
    ).value;





    if(name===""){


        alert(
            "टोली का नाम जरूरी है"
        );


        return;


    }





    let toliData={



        name:name,


        pramukh:pramukh,


        sahPramukh:sahPramukh,


        members:[],


        createdAt:
        new Date()
        .toISOString()



    };






    await addData(
        "toli",
        toliData
    );



    alert(
        "टोली सफलतापूर्वक बनाई गई"
    );



    loadDashboard();



}









// Load Toli List


async function loadToliList(){



    let toli =
    await getAllData(
        "toli"
    );



    let box =
    document.getElementById(
        "toliList"
    );



    if(!box)
    return;




    box.innerHTML="";





    toli.forEach(item=>{



        box.innerHTML +=`


        <div class="toli-card">


            <h3>

            👥 ${item.name}

            </h3>


            <p>

            प्रमुख:
            ${item.pramukh}

            </p>



            <p>

            सह प्रमुख:
            ${item.sahPramukh}

            </p>



            <p>

            सदस्य:
            ${item.members.length}

            </p>



            <button onclick="deleteToli(${item.id})">

            Delete

            </button>



        </div>


        `;



    });



}









// Add Member To Toli


async function addMemberToToli(
    toliId,
    memberId
){



    let toliList =
    await getAllData(
        "toli"
    );



    let toli =
    toliList.find(
        x=>x.id===toliId
    );



    if(!toli)
    return;




    if(
        !toli.members.includes(memberId)
    ){


        toli.members.push(
            memberId
        );


    }





    await updateData(
        "toli",
        toli
    );



    alert(
        "सदस्य टोली में जोड़ दिया गया"
    );



}









// Remove Toli


async function deleteToli(id){



    let list =
    await getAllData(
        "toli"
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
            "❌ 30 दिन से पहले टोली Delete नहीं कर सकते"
        );


        return;


    }





    await deleteData(
        "toli",
        id
    );



    alert(
        "टोली Delete हो गई"
    );



    loadDashboard();



}








// Get Total Toli


async function getTotalToli(){


    let data =
    await getAllData(
        "toli"
    );


    return data.length;


}
// Auto Load Toli

window.addEventListener("load",()=>{

    loadToliList();

});