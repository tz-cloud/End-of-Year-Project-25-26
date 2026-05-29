let hammer, info;

async function init(){
  let link = "https://organic-telegram-x5v6w4g767p5h6px7-8300.app.github.dev"; //replace with your Dev URL
  let route= "/hammer";

  info = await fetch(link+route);
  hammer = await info.json();
  console.log(hammer);

  generateCards(hammer);
}

function generateCards(hammer){
  // Display info as Flip Cards
  let centerpanel = document.getElementById("centerpanel");
  centerpanel.innerHTML = ""; //clear out the container
  
  // initialize strings for front and back HTML content
  let front ="";
  let back ="";

  for(let i=0; i<hammer.length; i++){
    let hammer = hammer[i]
    // create HTML for Flip card front
    front  = `<div class="card" >`;
    front +=   `<h3> Hammer ID : ${hammer.HammerId}</h3>`;
    front +=   `<div> Hammer Name : ${hammer.HammerName}</div>`;
    front +=   `<div> Item Tag : ${hammer.ItemTag}</div>`;
    front +=   `<p> Rarity : ${hammer.RarityType}</p>`;
    front += `</div>`;    
    // create HTML for Flip card back
    back  = `<div class="card" >`;
    back +=   `<div> Description : ${hammer.Description}</div>`;
    back +=   `<img src='hammer/${hammer.HammerImage}'>`;
    back +=   `<hr>`;
    back += `</div>`;
    // create Flip card object while passing front & back content
    let card = new FlipCard(front,back);
    card.render("centerpanel");// render Flip card in container
  }
}

function filter(){
  let rarity = document.getElementById("rarity").value;
  console.log(rarity);

  let hammerList = []; //create a list to add customers to
  
  for(let i=0; i<hammer.length;i++){
    let hammer = hammer[i] //get each customer
    
    if( hammer.RarityType == rarity ) {
          //add to the list
          hammerList.push(hammer);
    }
  }
  
  console.log(`number found ${hammerList.length}`)
  generateCards(hammerList);  
}