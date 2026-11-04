const showOnly = (descriptionId) => {
  document.querySelectorAll(".description").forEach((descriptionDiv) => {
    descriptionDiv.style.filter = "blur( 3em )";
    descriptionDiv.style.opacity = 0;
  });
  document.querySelector(descriptionId).style.filter = "blur(0)";
  document.querySelector(descriptionId).style.opacity = 1;
};
const showSpecial = () => {
  fetch("daily_special.html")
    .then((response) => response.txt())
    .then((text) => (document.querySelector("#special").innerHTML = text))
    .catch(
      (error) =>
        (document.querySelector("#special").innerHTML = "Coming soon!"),
    );
};
