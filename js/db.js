/* =====================================
   Offline Database
   शहीद भगत सिंह शाखा
   Made By Arpit
===================================== */


/*
   Local Database Structure

   swamsevak = []
   attendance = []
   toli = []
   reminder = []

*/


const DB_NAME = "ShaheedBhagatSinghSakhaDB";

const DB_VERSION = 1;


let db;



// Database Create

function initDB(){


    let request = indexedDB.open(DB_NAME, DB_VERSION);



    request.onupgradeneeded = function(event){


        db = event.target.result;



        // Swamsevak Store

        if(!db.objectStoreNames.contains("swamsevak")){


            let store = db.createObjectStore(
                "swamsevak",
                {
                    keyPath:"id",
                    autoIncrement:true
                }
            );


            store.createIndex(
                "mobile",
                "mobile",
                {
                    unique:false
                }
            );


        }




        // Attendance Store

        if(!db.objectStoreNames.contains("attendance")){


            db.createObjectStore(
                "attendance",
                {
                    keyPath:"id",
                    autoIncrement:true
                }
            );


        }





        // Toli Store

        if(!db.objectStoreNames.contains("toli")){


            db.createObjectStore(
                "toli",
                {
                    keyPath:"id",
                    autoIncrement:true
                }
            );


        }





        // Reminder Store

        if(!db.objectStoreNames.contains("reminder")){


            db.createObjectStore(
                "reminder",
                {
                    keyPath:"id",
                    autoIncrement:true
                }
            );


        }



    };





    request.onsuccess=function(event){


        db = event.target.result;

        console.log(
            "Database Ready"
        );


    };





    request.onerror=function(){

        console.log(
            "Database Error"
        );

    };


}







// Add Data

function addData(table,data){


    return new Promise((resolve,reject)=>{


        let transaction =
        db.transaction(
            table,
            "readwrite"
        );


        let store =
        transaction.objectStore(table);



        let request =
        store.add(data);



        request.onsuccess=()=>{

            resolve(true);

        };


        request.onerror=()=>{

            reject(false);

        };


    });


}







// Get All Data

function getAllData(table){


    return new Promise((resolve,reject)=>{


        let transaction =
        db.transaction(
            table,
            "readonly"
        );


        let store =
        transaction.objectStore(table);



        let request =
        store.getAll();



        request.onsuccess=()=>{


            resolve(
                request.result
            );


        };



        request.onerror=()=>{


            reject([]);


        };


    });


}








// Delete Data

function deleteData(table,id){


    return new Promise((resolve,reject)=>{


        let transaction =
        db.transaction(
            table,
            "readwrite"
        );


        let store =
        transaction.objectStore(table);



        let request =
        store.delete(id);



        request.onsuccess=()=>{


            resolve(true);


        };


        request.onerror=()=>{


            reject(false);


        };


    });


}








// Update Data

function updateData(table,data){


    return new Promise((resolve,reject)=>{


        let transaction =
        db.transaction(
            table,
            "readwrite"
        );



        let store =
        transaction.objectStore(table);



        let request =
        store.put(data);



        request.onsuccess=()=>{


            resolve(true);


        };



        request.onerror=()=>{


            reject(false);


        };


    });


}









// 30 Days Auto Delete Check


async function autoDeleteOldData(){



    let tables=[

        "swamsevak",
        "attendance",
        "toli",
        "reminder"

    ];




    let today =
    new Date();




    for(let table of tables){



        let data =
        await getAllData(table);




        for(let item of data){



            if(item.createdAt){



                let created =
                new Date(
                    item.createdAt
                );



                let difference =
                today-created;



                let days =
                difference /
                (1000*60*60*24);





                if(days>=30){


                    await deleteData(
                        table,
                        item.id
                    );


                    console.log(
                        "Deleted:",
                        item
                    );


                }



            }



        }



    }



}







// Device Date Time


function getDeviceDate(){


    return new Date()
    .toLocaleDateString(
        "hi-IN"
    );


}



function getDeviceTime(){


    return new Date()
    .toLocaleTimeString(
        "hi-IN"
    );


}








// Start Database


initDB();


// Auto Delete Run

setTimeout(()=>{


    autoDeleteOldData();


},3000);