let employees, info;

async function init(){
  let link = "https://organic-telegram-x5v6w4g767p5h6px7-8300.app.github.dev"; 
  let route= "/hammer";

  info = await fetch(link+route);
  hammer = await info.json();

  generateCards(hammer);
}

function generateCards(hammer){
  // Display info as a Modal
  let mainpanel = document.getElementById("centerpanel");
  mainpanel.innerHTML = ""; //clear out the container

  // initialize strings for modal text and HTML content
  let text ="";
  let content ="";
   
  for(let i=0; i<hammer.length; i++){
    let hammer = hammer[i]
    // create HTML for Modal text
    text  = `<div class="card" >`
    text += `<h3> Hammer ID : ${hammer.HammerId}</h3>`;
    text += `<div> Hammer Name : ${hammer.HammerName}</div>`;
    text += `<img src="hammer/${hammer.HammerImage}`;
    text += `<p> Item Tag: ${hammer.ItemTag} </p>`;
    text += `<p> Item Tag: ${hammer.RarityType} </p>`;
    text += `<hr>`;
    text += `</div>`;
    // create HTML for Modal content
    content  = `<div class="card" >`
    content += `<p> ${hammer.Description}</p>`;
    content += `<div>How To Obtain: <br> ${hammer.ObtainMethod}</div>`;
    content += `<hr>`;
    content += `</div>`;
     // create Modal object while passing text & content
    let modal = new FlipCard(text,content);
    modal.render("centerpanel"); // render Modal in container
  }  
}

function filter(){
  let RarityType = document.getElementById("rarity").value;
  console.log(RarityType);

  let newHammer = [];
  
  for(let i=0; i<hammer.length;i++){
    let hammer = hammer[i] //get each employee
    
    if( hammer.RarityType == RarityType) {
          //add to the list
          newHammer.push(hammer);
    }
    count++;
  }
  
  console.log(`number found ${newHammer.length}`)
  generateCards(newHammer);  
}