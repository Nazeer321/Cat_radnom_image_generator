const mainDiv=document.getElementsByClassName("main-div");
const textDiv=document.getElementsByClassName("text-div");
const button=document.getElementById("btn")
const heading=document.getElementsByTagName("h4")
const urlimage = `https://api.thecatapi.com/v1/images/search`;

function updateBackgroundImage() {
  fetch(urlimage)
    .then((response) => response.json())
    .then((data) => {
      console.log(data); // Check the response
      const imageUrl = data[0].url;

      if (imageUrl) {
        document.body.style.backgroundImage = `url('${imageUrl}')`;
        document.body.style.backgroundRepeat = "no-repeat";
        document.body.style.backgroundSize = "cover";
        document.body.style.backgroundPosition = "center";
      } else {
        console.error("Image URL is undefined");
      }
    })
    .catch((error) => console.error("Error fetching image:", error));
}

// 🔄 Call every 2 seconds (2000 milliseconds)
setInterval(updateBackgroundImage, 10000);
const url =`https://uselessfacts.jsph.pl/api/v2/facts/random`;
// fetching url
async function load(link) {
    let response=await fetch(link)
    if (!response.ok){
        console.log("your geeting erorl")
    }else{
        return response.json()
        console.log("link loaded")
    }
    
    
    
}



button.addEventListener("click",async ()=>{
    const data=await load(url)

    console.log(typeof(data))
    for(let key in data){
        console.log(`${key}`)
    }
    let randomInt = Math.floor(Math.random() * 10) + 1;
    heading[0].innerHTML=data.text

})
button.addEventListener("dblclick",()=>{
    loacation.reload(true)
})

