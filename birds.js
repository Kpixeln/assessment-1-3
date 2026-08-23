function changeBird(image, description, altText) {
  document.getElementById("bird-image").src = image;
  document.getElementById("bird-image").alt = altText;
  document.getElementById("bird-description").textContent = description;
}