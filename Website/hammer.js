let hammers, info;

async function init(){
  let link = "https://organic-telegram-x5v6w4g767p5h6px7-8300.app.github.dev"; //replace with your Dev URL
  let route= "/hammer";

  info = await fetch(link+route);
  hammers = await info.json();
  console.log(hammers);

  generateCards(hammers);
}

function generateCards(hammers){
  // Display info as Flip Cards
  let centerpanel = document.getElementById("centerpanel");
  centerpanel.innerHTML = ""; //clear out the container
  
  // initialize strings for front and back HTML content
  let front ="";
  let back ="";

  for(let i=0; i<hammers.length; i++){
    let hammer = hammers[i]
    // create HTML for Flip card front
    front  = `<div class="card" >`;
    front +=   `<h3> Hammer Name: <br> ${hammer.HammerName}</h3>`;
    front +=   `<img src='hammer/${hammer.HammerImage}'>`;
    front += `</div>`;    
    // create HTML for Flip card back
    back  = `<div class="card" >`;
    back +=   `<h3 style="color:rgb(223, 190, 0);" > Item Tag: ${hammer.ItemTag}</h3>`; 
    back +=   `<h3 style="color:orange";> Rarity: ${hammer.RarityType}</h3>`;
    back +=   `<span style="font-weight:bold";> Description: </span> <br> <p>${hammer.Description}</p>`;
    back +=   `<hr>`;
    back += `</div>`;
    // create Flip card object while passing front & back content
    let card = new FlipCard(front,back);
    card.render("centerpanel");// render Flip card in container
  }
}

//filter rarity
function filter(){
  let rarity = document.getElementById("rarity").value;
  console.log(rarity);

  let hammersList = []; //create a list to add customers to
  
  for(let i=0; i<hammers.length;i++){
    let hammer = hammers[i]; //get each customer
    
    if( hammer.RarityType == rarity ) {
          //add to the list
          hammersList.push(hammer);
    }
  }
  
  console.log(`number found ${hammersList.length}`)
  generateCards(hammersList);  
}

//filter name
function filter1(){
  let tag = document.getElementById("tag").value;
  console.log(tag);

  let hammersList = []; //create a list to add customers to
  
  for(let i=0; i<hammers.length;i++){
    let hammer = hammers[i] //get each customer
    
    if( hammer.ItemTag == tag ) {
          //add to the list
          hammersList.push(hammer);
    }
  }
  
  console.log(`number found ${hammersList.length}`)
  generateCards(hammersList);  
}