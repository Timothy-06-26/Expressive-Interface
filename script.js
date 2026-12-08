
let introScene = document.querySelector("#intro");
let collectionScene = document.querySelector("#collection");
let beginButton = document.querySelector("#begin-button");
let backButton = document.querySelector("#back-button");
let collectionContinue = document.querySelector("#collection-continue");
let feelingScene = document.querySelector("#feeling");
let reflectionScene = document.querySelector("#reflection");


// Find the purchase form and the elements inside the collection
let purchaseForm = document.querySelector("#purchase-form");
let purchaseNameInput = document.querySelector("#purchase-name");
let purchaseAmountInput = document.querySelector("#purchase-amount");
let purchaseList = document.querySelector("#purchase-list");
let purchaseCount = document.querySelector("#purchase-count");
let purchaseTotal = document.querySelector("#purchase-total");
let emptyPurchasesMessage = document.querySelector("#empty-purchases");


//Storage of purchases entered by user
//let is used so the info can be replaced when a purchase is removed.

let purchases = []

//This number gives every new purchase a different ID
//let is used because it increases each time a purchase is added

let nextPurchaseId = 1;

//Shows one scene and hides the other one without refreshing the page

function showScene(sceneToShow, sceneToHide) {
  sceneToHide.hidden = true;
  sceneToHide.classList.remove("is-active");

  sceneToShow.hidden = false;
  sceneToShow.classList.add("is-active");
}

//When users click the explore button, shows the collection scene.

beginButton.addEventListener("click", function () {
  showScene(collectionScene, introScene);
});

//Back button allows users to return to the opening scene.
backButton.addEventListener("click", function () {
  showScene(introScene, collectionScene);
});

//Continue from Page 2
collectionContinue.addEventListener("click",function(){
showScene(feelingScene, collectionScene);

});

//Listen for the form being submitted when the user adds a purchase.
purchaseForm.addEventListener("submit", function (event) {
//Stop the browser from refreshing the page after form submission.
event.preventDefault();

//Read the values entered into the two form fields
let purchaseName = purchaseNameInput.value.trim();
let purchaseAmount = Number(purchaseAmountInput.value);

//Check that the name and amount are valid before saving the purchase.
if (purchaseName === "" || !Number.isFinite(purchaseAmount) || purchaseAmount <= 0) {
  return;
}

//Creating an object to represent this purchase.

let newPurchase = {
  id: nextPurchaseId,
  name: purchaseName,
  amount: purchaseAmount,
  category: null
};

//the push method here, pushes the new purchase object to the purchases array.

purchases.push(newPurchase);

//Increase the ID so the next purchase has a different one.
nextPurchaseId = nextPurchaseId + 1

//Update the receipts and total shown on the page.
displayPurchases();

//Clear the form so the user can add another purchase.
purchaseForm.reset();
purchaseNameInput.focus();
});

//Create and display a receipt for every purchase in the array.
function displayPurchases() {
  // Remove the previous receipt elements before drawing the updated list.
  purchaseList.innerHTML = "";


//Show the empty message only when there are no purchases.

emptyPurchasesMessage.hidden = purchases.length > 0;

//Go through every purchase in the array, one at a time.
purchases.forEach(function (purchase) {
  //Create the main receipt container.
  let receipt = document.createElement("article");
  receipt.classList.add ("purchase-receipt");

  //Create a container for the purchase name and small receipt label.
  let receiptInfo = document.createElement("div");
  receiptInfo.classList.add("purchase-receipt-info");
  
 // Creating and fill in the purchase name.
   let name = document.createElement("span");
   name.classList.add("purchase-receipt-name");
   name.textContent = purchase.name;

  // Creating a small label beneath the purchase name.
   let label = document.createElement("span");
  label.classList.add("purchase-receipt-label");
  label.textContent = "RECORDED PURCHASE";

  // Creating and fill in the purchase amount.
        let amount = document.createElement("span");
        amount.classList.add("purchase-receipt-amount");
        amount.textContent = "$" + purchase.amount.toFixed(2);

  //Creating a button that removes this purchase from the collection.
  let removeButton =  document.createElement("button");
  removeButton.classList.add("remove-purchase-button");
  removeButton.type = "button";
  removeButton.textContent = "Remove";
  removeButton.setAttribute("aria-label", "Remove" + purchase.name);

  //When Remove is clicked, call the function with this purchase's ID.
  removeButton.addEventListener("click", function () {
    removePurchase(purchase.id);

  });

  //Put the name and label inside their information container.
  receiptInfo.appendChild(name);
  receiptInfo.appendChild(label);

  //Put all the receipt parts inside the main receipt container.
  receipt.appendChild(receiptInfo);
  receipt.appendChild(amount);
  receipt.appendChild(removeButton);

  //Add the finished receipt to the page.
  purchaseList.appendChild(receipt);

});

//Update the number of purchases and the total amount.
updatePurchaseSummary(); 

}

//Updating the purchase count and total displayed below the receipts.
function updatePurchaseSummary() {
// the total at Zero each time we recalculate it.
  let total = 0;

  purchases.forEach(function (purchase){
    total = total + purchase.amount;
  });

//Display the number of purchases with the correcct singular or plural word.
if (purchases.length === 1) {
  purchaseCount.textContent = "1 purchase";
} else {
  purchaseCount.textContent = purchases.length + " purchases";
}

//Display the total withh two decimals places.
purchaseTotal.textContent = "$" + total.toFixed(2);
}

//Remove a purchase by keeping every item except the one with the selected ID.
function removePurchase(purchaseId) {
  purchases = purchases.filter(function (purchase) {
    return purchase.id !== purchaseId;
  });

  //Redraw the receipts and recalculate the total.
  displayPurchases();
}

//Display the empty state and zero total when the page first loads.
displayPurchases();

//Scene 3: The feeling

let selectedFeeling = null

let feelingOptions = document.querySelectorAll(".feeling-option");
let feelingContinue = document.getElementById("feeling-continue");

//Detect when a feeling is selected
feelingOptions.forEach(function(button)  {
Regret

  button.addEventListener("click", function () {

selectedFeeling = button.dataset.feeling;

//Clears selection of previous option after a new one is selected.
feelingOptions.forEach(function(option){
  option.classList.remove("selected")
});

//Highlight the newly selected feeling.
button.classList.add("selected");


//Enabling the continue button

feelingContinue.disabled = false;

  });

});

let reflectionTotal = document.querySelector("#reflection-total");
let reflectionFeeling = document.querySelector("#reflection-feeling");
let reflectionMessage = document.querySelector("#reflection-message");
let restartButton = document.querySelector("#restart-button");

//Continue to Scene 4

feelingContinue.addEventListener("click", function () {
  
let total = 0;

purchases.forEach(function(purchase){
  total = total + purchase.amount;
});

reflectionTotal.textContent = "$" + total.toFixed(2);

reflectionFeeling.textContent = selectedFeeling;

if (selectedFeeling === "Worth it") {

  reflectionMessage.textContent =
  "You feel that your purchases were worth it and brought you value. Always remember why you wanted them";

}else if (selectedFeeling === "Regret") {
  reflectionMessage.textContent =
  "Looking back can help you figure out which purchases would be worth it next time!";
} else {

  reflectionMessage.textContent = 
  "Spending doesn't have to be that deep, not everything needs a second thought.";
}

showScene(reflectionScene, feelingScene);

});

//Restart the experience

restartButton.addEventListener("click", function () {
  showScene(introScene, reflectionScene);
});