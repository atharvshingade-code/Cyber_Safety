const form = document.getElementById("reportForm");
const learnBtn = document.getElementById("learnBtn");

learnBtn.addEventListener("click", function() {
  document.getElementById("about").scrollIntoView({ behavior: "smooth" });
});

form.addEventListener("submit", function(event) {
  event.preventDefault();
  alert("Thank you! Your issue has been submitted.");
  form.reset();
});
