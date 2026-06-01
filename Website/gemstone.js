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
    text  = `<div class="card" >`
    text += `<h3> Employee ID : ${gem.GemstoneId}</h3>`;
    text += `<div> Gemstone Name : ${gem.GemstoneName}</div>`;
    text += `<div> Item Tag : ${gem.ItemTag}</div>`;
    text +=   `<p> Rarity : ${gem.RarityType}</p>`;
    text += `<hr>`;
    text += `</div>`;
    // create HTML for Modal content
    content  = `<div class="card" >`
    content +=   `<img src='gemstone/${gem.GemstoneImage}'>`;
    content +=   `<div> Description : ${gem.Description}</div>`;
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

  let gemstoneList = []; //create a list to add employees to
  
  for(let i=0; i<gemstone.length;i++){
    let gem = gemstone[i] //get each employee
    
    if( gem.RarityType == rarity ) {
          //add to the list
          gemstoneList.push(gemstone);
    }
  }
  
  console.log(`number found ${gemstoneList.length}`)
  generateCards(gemstoneList);  
}

