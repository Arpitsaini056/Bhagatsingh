/* =====================================
   Service Worker
   शहीद भगत सिंह शाखा
   Made By Arpit
===================================== */


const CACHE_NAME =
"shaheed-bhagat-singh-sakha-v1";



const FILES_TO_CACHE = [


    "index.html",


    "css/style.css",


    "css/responsive.css",


    "js/app.js",


    "js/db.js",


    "js/dashboard.js",


    "js/swamsevak.js",


    "js/attendance.js",


    "js/toli.js",


    "js/reminder.js",


    "js/backup.js"


];







// Install


self.addEventListener(
"install",
event=>{


    event.waitUntil(


        caches.open(
            CACHE_NAME
        )
        .then(cache=>{


            return cache.addAll(
                FILES_TO_CACHE
            );


        })


    );


});








// Activate


self.addEventListener(
"activate",
event=>{


    event.waitUntil(


        caches.keys()
        .then(keys=>{


            return Promise.all(

                keys.map(key=>{


                    if(
                        key!==CACHE_NAME
                    ){

                        return caches.delete(
                            key
                        );

                    }


                })


            );


        })


    );


});








// Fetch Offline


self.addEventListener(
"fetch",
event=>{


    event.respondWith(


        caches.match(
            event.request
        )
        .then(response=>{


            return response ||

            fetch(
                event.request
            );


        })


    );


});