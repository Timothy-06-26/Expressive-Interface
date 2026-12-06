// After the receipt
// The javascript is for the transitions between the 2 scenes

let introScene = document.querySelector("#intro");
let collectionScene = document.querySelector("#collection");
let beginButton = document.querySelector("#begin-button");
let backButton = document.querySelector("#back-button");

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