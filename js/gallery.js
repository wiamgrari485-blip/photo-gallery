/* Galerie de photos interactive
   upDate(previewPic) : appelée par onmouseover sur une miniature
   unDo()             : appelée par onmouseout quand la souris quitte la miniature */

function upDate(previewPic) {
  // a. Vérifier que l'événement se déclenche
  console.log("Événement onmouseover déclenché");

  // b. Afficher les informations de l'image survolée
  console.log("alt : " + previewPic.alt);
  console.log("src : " + previewPic.src);

  // c. Récupérer la div dont l'identifiant est "image"
  var imageDiv = document.getElementById("image");

  // Remplacer le texte de la div par le texte alt de l'image survolée
  imageDiv.innerHTML = previewPic.alt;

  // e. Remplacer l'image d'arrière-plan par la source de l'image survolée
  imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
  console.log("Événement onmouseout déclenché");

  var imageDiv = document.getElementById("image");

  // a. Remettre l'image d'arrière-plan à sa valeur d'origine : url('')
  imageDiv.style.backgroundImage = "url('')";

  // b. Remettre le texte d'origine
  imageDiv.innerHTML = "Hover over an image below to display here.";
}
