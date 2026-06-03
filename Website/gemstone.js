let gemstone, info;

async function init(){
  let link = "https://organic-telegram-x5v6w4g767p5h6px7-8300.app.github.dev"; //replace with your Dev URL
  let route= "/gemstone";

  info = await fetch(link+route);
  gemstone = await info.json();
  console.log(gemstone);

  generateCards(gemstone);
}

function generateCards(gemstone){
  // Display info as a Modal
  let mainpanel = document.getElementById("centerpanel");
  mainpanel.innerHTML = ""; //clear out the container

  // initialize strings for modal text and HTML content
  let text ="";
  let content ="";
   
  for(let i=0; i<gemstone.length; i++){
    let gem = gemstone[i]
    // create HTML for Modal text
    text  = `<div class="card" >`;
    text += `<h3> Gemstone Name : <br> ${gem.GemstoneName}</h3>`;
    text +=   `<img src='gemstone/${gem.GemstoneImage}'>`;
    text += `<hr>`;
    text += `</div>`;
    // create HTML for Modal content
    content  = `<div class="card" >`
    content += `<h3 style="color:rgb(223, 190, 0);" > Item Tag : ${gem.ItemTag}</h3>`;
    content +=  `<h3 style="color:orange";> Rarity : ${gem.RarityType}</h3>`;
    content +=   `<span style="font-weight:bold;"> Description: </span> <br> <p>${gem.Description}</p>`;
    content += `<hr>`;
    content += `</div>`;
     // create Modal object while passing text & content
    let modal = new Modal(text,content);
    modal.render("centerpanel"); // render Modal in container
  }  
}

function filter(){
  let rarity = document.getElementById("rarity").value;
  console.log(rarity);

  let gemstoneList = []; 
  for(let i=0; i<gemstone.length;i++){
    let gem = gemstone[i];
    
    if( gem.RarityType == rarity ) {
          //add to the list
          gemstoneList.push(gem);
    }
  }
  
  console.log(`number found ${gemstoneList.length}`)
  generateCards(gemstoneList);  
}

function filter1(){
  let tag = document.getElementById("tag").value;
  console.log(tag);

  let gemstoneList = []; 
  for(let i=0; i<gemstone.length;i++){
    let gem = gemstone[i];
    
    if( gem.ItemTag == tag ) {
          //add to the list
          gemstoneList.push(gem);
    }
  }
  
  console.log(`number found ${gemstoneList.length}`)
  generateCards(gemstoneList);  
}

