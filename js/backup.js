/* =====================================
   Backup & Restore System
   शहीद भगत सिंह शाखा
   Made By Arpit
===================================== */



const backupTables = [

    "swamsevak",
    "attendance",
    "toli",
    "reminder"

];






// Export Backup


async function exportBackup(){



    let backupData = {};





    for(let table of backupTables){


        backupData[table] =
        await getAllData(
            table
        );


    }







    let fileData =
    JSON.stringify(
        backupData,
        null,
        2
    );





    let blob =
    new Blob(
        [fileData],
        {
            type:"application/json"
        }
    );





    let url =
    URL.createObjectURL(
        blob
    );





    let a =
    document.createElement(
        "a"
    );



    a.href=url;



    a.download =
    "Shaheed_Bhagat_Singh_Sakha_Backup.json";



    a.click();




    URL.revokeObjectURL(
        url
    );



    alert(
        "Backup Save हो गया"
    );



}









// Import Backup


function importBackup(event){



    let file =
    event.target.files[0];



    if(!file)
    return;





    let reader =
    new FileReader();




    reader.onload = async function(e){



        let data =
        JSON.parse(
            e.target.result
        );





        for(let table of backupTables){



            if(data[table]){


                for(let item of data[table]){


                    await addData(
                        table,
                        item
                    );


                }


            }



        }






        alert(
            "Backup Restore हो गया"
        );



        location.reload();



    };






    reader.readAsText(
        file
    );



}








// Clear All Data


async function clearAllData(){



    let confirmDelete =
    confirm(
        "क्या आप पूरा डेटा हटाना चाहते हैं?"
    );



    if(!confirmDelete)
    return;





    for(let table of backupTables){



        let data =
        await getAllData(
            table
        );



        for(let item of data){



            await deleteData(
                table,
                item.id
            );


        }



    }






    alert(
        "सारा डेटा हट गया"
    );



    location.reload();



}









// Backup Reminder


function backupReminder(){



    let lastBackup =
    localStorage.getItem(
        "lastBackup"
    );



    if(!lastBackup){


        return;


    }




    let old =
    new Date(
        lastBackup
    );



    let today =
    new Date();





    let days =
    (today-old)/
    (1000*60*60*24);





    if(days>=7){


        console.log(
            "Backup लेने का समय है"
        );


    }



}






function saveBackupDate(){



    localStorage.setItem(

        "lastBackup",

        new Date()
        .toISOString()

    );


}



backupReminder();
// Backup Page Load


window.addEventListener("load",()=>{


    console.log(
        "Backup System Ready"
    );


});