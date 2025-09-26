document
  .getElementById("btn-show-history")
  .addEventListener("click", function () {
    document.getElementById("history-section").classList.remove("hidden");

    document.getElementById("details-section").classList.add("hidden");
    //
  });
document.getElementById("donation-part").addEventListener("click", function () {
  document.getElementById("details-section").classList.remove("hidden");
  document.getElementById("history-section").classList.add("hidden");
});

const btnShowHistory = document.getElementById("btn-show-history");
const donationPart = document.getElementById("donation-part");

btnShowHistory.addEventListener("click", function () {
  btnShowHistory.classList.add("active");
  donationPart.classList.remove("active");
});
donationPart.addEventListener("click", function () {
  donationPart.classList.add("active");
  btnShowHistory.classList.remove("active");
});

// blog
document.getElementById("blog").addEventListener("click", function () {
  window.location.href = "FAQ.html";
});
