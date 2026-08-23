function changeBird(image, description, altText) {
  document.getElementById("bird-image").src = image;
  document.getElementById("bird-image").alt = altText;
  document.getElementById("bird-description").textContent = description;
}
function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme");

  if (currentTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "light");
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
  }
}