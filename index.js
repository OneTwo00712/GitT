/*let getTodo=(callback)=>{
    
    return new Promise((resolve,reject)=>{
        let request = new XMLHttpRequest();
        request.addEventListener("readystatechange", () => {
    // Only act when the request is fully complete (state 4)
    if (request.readyState === 4 && request.status === 200) {
            // Success! 
            let datas=JSON.parse(request.responseText);
            //callback(datas,undefined);
            resolve(datas);
        } else if(request.status === 404){
            // This only runs if the request finished but failed (e.g., 404 or 500)
            //callback(undefined,"Something's is going wrong.");
            reject("Something's going worng")
        }
});

request.open("GET",callback);
request.send(); // Corrected method name
    })
}
getTodo("name.json")
.then((data)=>{
    console.log(data);
    return getTodo("name.json")
})
.then((data)=>{
    console.log(data);
})
.catch((err)=>{
    console.log(err);
})*/

//fetch Api

// fetch("name.json")
// .then((response)=>{
//     return response.json();
// })
// .then((data)=>{
//     console.log(data);
// })
// .catch((err)=>{
//     console.log("Here We Go!")
// })

// Async Await

let getFun = async () => {
  let response = await fetch("name.json");
  // console.log(reponse);
  if (response.status == 404) {
    return new Error("Your URL is Wrong");
  }
  let datas = response.json();
  // console.log(datas);
  return datas;
};
getFun()
  .then((datas) => {
    console.log(datas);
  })
  .catch((err) => {
    console.log(err.message);
  });
