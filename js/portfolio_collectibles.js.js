//   collectibles.js - Immutable Collectibles Website - Page 2
//  By Lisa Everard (Student ID - 22198598 ) - HDBC_JANBL

//    Continuous Assessment 2 - Web Design and Client Side Scripting 
//    /*======== Immutable Collectible Website =========*/




//***************************************
// NAV BAR JS - open /close
//*****************************************

const bar = document.getElementById('bar');
const close = document.getElementById('close');
const nav = document.getElementById('navbar');

if (bar) {
    bar.addEventListener('click', () => {
        nav.classList.add('active');
    })
}

if (close) {
    close.addEventListener('click', () => {
        nav.classList.remove('active');
    })
}


//************************************************************/
// DOM - Using Array and loop instead of lengthy if statement
//************************************************************/



function hideDIVs() {
  const divsToHide = [
    "common",
    "uncommon",
    "rare",
    "epic",
    "legendary",
    "cowl1",
    "cowl2",
    "cowl3",
    "cowl4",
    "cowl5",
    "common_superman",
    "uncommon_superman",
    "rare_superman",
    "epic_superman",
    "legendary_superman",
  ];

  for (let i = 0; i < divsToHide.length; i++) {
    document.getElementById(divsToHide[i]).style.display = "none";
  }
}
//*********clear console error cannot read properties null first*****************//
//editing out as did not work before or after function -- document.addEventListener("DOMContentLoaded", hideDIVs);
//************************************************************/
// DOM - Using Array and loop instead of lengthy if statement
//************************************************************/

function alertChoice() {
  var userChoice = document.getElementById("HarleyQuinn").value;

  var items = ["common", "uncommon", "rare", "epic", "legendary"];

  for (var i = 0; i < items.length; i++) {
    if (userChoice == items[i]) {
      document.getElementById(items[i]).style.display = "block";
    } else {
      document.getElementById(items[i]).style.display = "none";
    }
  }
}

//***********************************************************/
// DOM - Using Array and loop instead of lengthy if statement
//***********************************************************/
function alertOption() {
  var userSelect = document.getElementById("Batcowls").value;

  var cowls = ["cowl1", "cowl2", "cowl3", "cowl4", "cowl5"];

  for (var i = 0; i < cowls.length; i++) {
    if (userSelect == cowls[i]) {
      document.getElementById(cowls[i]).style.display = "block";
    } else {
      document.getElementById(cowls[i]).style.display = "none";
    }
  }
}
//***********************************************************/
// DOM - Using Array and loop instead of lengthy if statement
//***********************************************************/
function alertSelect() {
  var userPick = document.getElementById("Superman").value;

  var supes = [
    "common_superman",
    "uncommon_superman",
    "rare_superman",
    "epic_superman",
    "legendary_superman",
  ];

  for (var i = 0; i < supes.length; i++) {
    if (userPick == supes[i]) {
      document.getElementById(supes[i]).style.display = "block";
    } else {
      document.getElementById(supes[i]).style.display = "none";
    }
  }
}

const fullscreenButtons = document.querySelectorAll(".fullscreen-button");

fullscreenButtons.forEach((button) => {
  const img = button.parentElement.querySelector("img");

  button.addEventListener("click", () => {
    img.requestFullscreen();
  });
});

//ADD COUNTDOWN TIMER FOR WEEKLY COMIC DROP ON THE NFT.DCUNIVERSE.COM WEBSITE
function countdownTimer(elementID, endTime) {
  const countdownElement = document.getElementById(elementID);

  const interval = setInterval(() => {
    const remainingTime = Date.parse(endTime) - Date.now();

    if (remainingTime <= 0) {
      clearInterval(interval);
      countdownElement.innerHTML = "Auction has ended.";
      return;
    }

    const days = Math.floor(remainingTime / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (remainingTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor(
      (remainingTime % (1000 * 60 * 60)) / (1000 * 60)
    );
    const seconds = Math.floor((remainingTime % (1000 * 60)) / 1000);

    countdownElement.innerHTML = `Time remaining: ${days}d ${hours}h ${minutes}m ${seconds}s`;
  }, 1000);
}

//***********************************************************/
// DOM - CREATE ARITHMETIC CALCULATION FOR MARKET VALUE AND UNREALISED GAIN LOSS USING JAVASCRIPT
//***********************************************************/

// function to calculate market value
function calculateMarketValue(btn) {
  var row = btn.parentNode.parentNode;
  var quantity = row.querySelector('input[name="quantity"]').value;
  var marketPrice = row.cells[6].innerHTML;
  var marketValue = quantity * marketPrice;
  if (!isNaN(marketValue)) {
    row.querySelector(".market-value").innerHTML = marketValue;
    calculateGainLoss(row); // calculate gain/loss here
    calculateTotalMarketValue();
  } else {
    row.querySelector(".market-value").innerHTML = "NaN";
    row.querySelector(".gain-loss").innerHTML = "NaN";
  }
}
// **************************************************
//pressing the Calc MV button will also calculate the Gain/Loss
// **************************************************
function calculateGainLoss(row) {
  var costPrice = parseFloat(row.cells[5].innerHTML);
  var quantity = parseInt(row.cells[4].querySelector("input[type=number]").value);
  var marketValue = parseFloat(row.querySelector(".market-value").innerHTML);
  var gainLoss = (marketValue - (costPrice * quantity)).toFixed(2);
  row.querySelector(".gain-loss").innerHTML = gainLoss;
}
//******************************************//
// function to calculate total market value - DOES NOT WORK PLEASE IGNORE!//
//******************************************//

function calculateTotalMarketValue() {
  var marketValues = document.querySelectorAll("#market-values td");
  var total = 0;
  for (var i = 0; i < marketValues.length; i++) {
    var value = parseFloat(marketValues[i].textContent);
    if (!isNaN(value)) {
      total += value;
    }
  }
  document.querySelector("#total-market-value").textContent =
    "$" + total.toFixed(2);
}
//******************************************//
// function to delete a row from the portfolio//
//******************************************//
function deleteRow(btn) {
  var row = btn.parentNode.parentNode;
  row.parentNode.removeChild(row);
}
// **************************************************
// add event listener to siteNAV in footer.  
//The default is that the siteNAV is hidden but become visible when someone click the hyperlink
// **************************************************
function toggleSiteNAV() {
  const testimonialsContainer = document.getElementById("siteNAV");

  if (testimonialsContainer.style.display === "none") {
    testimonialsContainer.style.display = "block";
  } else {
    testimonialsContainer.style.display = "none";
  }
}

// add event listener to Testimonials in footer.  
//The default is that the Testimonials is hidden but become visible when someone click the hyperlink
// **************************************************
function toggleTestimonials() {
  const testimonialsContainer = document.getElementById("testimonials");

  if (testimonialsContainer.style.display === "none") {
    testimonialsContainer.style.display = "block";
  } else {
    testimonialsContainer.style.display = "none";
  }
}
// **************************************************
// OPEN AND CLOSE SIGNUP FORM IN THE FOOTER
// **************************************************
function openForm() {
  document.getElementById("myForm").style.display = "block";
}

function closeForm() {
  document.getElementById("myForm").style.display = "none";
}
// **************************************************
// OPEN AND CLOSE SITENAV IN THE FOOTER
// **************************************************
function openNAV() {
  document.getElementById("siteNAV").style.display = "block";
}

function closeNAV() {
  document.getElementById("siteNAV").style.display = "none";
}


// **************************************************
// EMAIL FOR VALIDATION
// **************************************************
function validateForm() {
  var email = document.getElementById("email").value;
  var password = document.getElementById("password").value;

  if (email == "") {
    alert("Email must be filled out");
    return false;
  }

  if (password == "") {
    alert("Password must be filled out");
    return false;
  }
}

// **************************************************
// POP UP ON SIGNUP OPTIONS
// **************************************************
function alertMessage(pick) {
  if (pick.value == "both") {
    alert("We are delighted to bring you more DC NFT alpha");
  }
}
// **************************************************
// INSERT DATE INTO PORTFOLIO
// **************************************************
function showDate() {
  var today = new Date();
  var date = today.toDateString();
  alert("Today's date is " + date);
}
// **************************************************
// FINAL ATTEMPT TO CALC TOTAL MARKET VALUE USING JQUERY
// **************************************************
function calculateTotalMarketValue() {
  var sum = 0;
  $('#my-table td.market-value').each(function() {
    sum += parseInt($(this).text());
  });
  $('#total-market-value-sum').text(sum);
}
// **************************************************
// ALERT USER THAT CALC TOTAL MV BUTTON IS A PLACEMARKER FOR THE CALC
// **************************************************

function calculate() {
  alert("The website will make the calculation for you after the individual row MV calcs are done, be sure to remove the NFTs not in your portfolio.");
  }

// **************************************************
// MOUSE ROLLOVER - COMIC 1 AND 2 AND SPONSORED AS 1 AND 2
// **************************************************

function myComic(img){
  if (img.src.includes("legacyCowl.jpg")) {
    img.src = "images/collectibles/legacyCowl2.jpg";
  } else {
    img.src = "images/collectibles/legacyCowl.jpg";
  }
}

function myMerch(img){
  if (img.src.includes("product9.png")) {
    img.src = "images/product/product11.png";
  } else {
    img.src = "images/product/product9.png";
  }
}