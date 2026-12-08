// After the receipt
// The javascript is for the transitions between the 2 scenes

let introScene = document.querySelector("#intro");
let collectionScene = document.querySelector("#collection");
let beginButton = document.querySelector("#begin-button");
let backButton = document.querySelector("#back-button");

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

//When users click the exlore button, shows the collection scene.

beginButton.addEventListener("click", function () {
  showScene(collectionScene, introScene);
});

//Back button allows users to return to the opening scene.
backButton.addEventListener("click", function () {
  showScene(introScene, collectionScene);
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

Let newPurchase = {
  id: nextPurchaseId,
  name: purchaseName,
  amount: purchaseAmount,
  category: null
};

//Add the new purchase object to the purchases array.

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
}

//Show the empty message only when there are no purchases.

emptyPurchasesMessage.hidden = purchases.length > 0;

//Go through every purchase in the array, one at a time.