/* =====================================
   Swamsevak Management
   शहीद भगत सिंह शाखा
   Made By Arpit
===================================== */


let editSwamsevakId = null;



// Save Swamsevak

async function saveSwamsevak(data){


    data.createdAt =
    new Date().toISOString();



    await addData(
        "swamsevak",
        data
    );



    alert(
        "स्वयंसेवक सफलतापूर्वक जोड़ा गया"
    );



    loadDashboard();


}








// Get All Swamsevak


async function showSwamsevak(){


    let list =
    await getAllData(
        "swamsevak"
    );



    console.log(
        list
    );



}








// Update Swamsevak


async function updateSwamsevak(data){


    await updateData(
        "swamsevak",
        data
    );


    alert(
        "डेटा अपडेट हो गया"
    );


    loadDashboard();


}








// Delete Swamsevak


async function removeSwamsevak(id){



    let data =
    await getAllData(
        "swamsevak"
    );



    let member =
    data.find(
        item=>item.id===id
    );





    if(!member)
    return;






    let created =
    new Date(
        member.createdAt
    );



    let today =
    new Date();




    let days =
    (today-created)/
    (1000*60*60*24);





    if(days < 30){


        alert(
            "❌ 30 दिन पूरे होने से पहले डेटा Delete नहीं कर सकते"
        );


        return;


    }





    await deleteData(
        "swamsevak",
        id
    );



    alert(
        "डेटा Delete हो गया"
    );



    loadDashboard();


}








// Create Form Data


function createSwamsevakObject(){



    let name =
    document.getElementById(
        "swName"
    ).value;



    let father =
    document.getElementById(
        "swFather"
    ).value;



    let mobile =
    document.getElementById(
        "swMobile"
    ).value;




    let dob =
    document.getElementById(
        "swDob"
    ).value;




    let address =
    document.getElementById(
        "swAddress"
    ).value;




    let toli =
    document.getElementById(
        "swToli"
    ).value;



    let dayitva =
    document.getElementById(
        "swDayitva"
    ).value;







    if(
        name==="" ||
        mobile===""

    ){

        alert(
            "नाम और मोबाइल जरूरी है"
        );

        return null;

    }







    return {


        name:name,

        father:father,

        mobile:mobile,

        dob:dob,

        address:address,

        toli:toli,

        dayitva:dayitva,

        status:"Sakriya",

        createdAt:
        new Date()
        .toISOString()


    };



}








// Form Submit Button


async function addNewSwamsevak(){



    let data =
    createSwamsevakObject();




    if(data){


        await saveSwamsevak(
            data
        );


    }



}









// Load Member List


async function loadSwamsevakList(){


    let members =
    await getAllData(
        "swamsevak"
    );



    let box =
    document.getElementById(
        "swamsevakList"
    );



    if(!box)
    return;





    box.innerHTML="";




    members.forEach(member=>{


        box.innerHTML += `

        <div class="member-card">

            <h3>
            ${member.name}
            </h3>


            <p>
            📱 ${member.mobile}
            </p>


            <p>
            👥 ${member.toli}
            </p>


            <p>
            🎯 ${member.dayitva}
            </p>


            <button onclick="removeSwamsevak(${member.id})">
            Delete
            </button>


        </div>


        `;


    });



}
