document
  .getElementById("noakhaliButtonHandler")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const noakhaliInputFeild = getInputFieldValueById("noakhali-input-feild");
    // console.log(noakhaliInputFeild)
    const noakhaliTextFeild = getTextFieldValueById("noakhali-total-add-money");

    if (isNaN(noakhaliInputFeild)) {
      alert("Pls try again.");
      return;
    }
    if (noakhaliTextFeild > noakhaliInputFeild) {
      alert("faild try again.");
      return;
    }

    const totalAmount = noakhaliInputFeild + noakhaliTextFeild;
    document.getElementById("noakhali-total-add-money").innerText = totalAmount;
    alert("Congrasulations");

    const upTotalAmount = getTextFieldValueById("up-total-amount");
    const newTotalAmount = upTotalAmount - noakhaliInputFeild;
    document.getElementById("up-total-amount").innerText = newTotalAmount;

    const historyContainer = document.getElementById("history-container");
    const div = document.createElement("div");
    const h3 = document.createElement("h3");
    h3.innerText = `${noakhaliInputFeild} Taka is Donated for famine-2024 at Nokhali, Bangladesh`;
    h3.style.fontSize = "25px";
    h3.style.fontWeight = "600";
    div.appendChild(h3);
    const p = document.createElement("p");
    p.innerText = new Date();
    div.style.boxShadow = "10px 10px 5px gray";
    div.style.padding = "15px";
    div.style.width = "80%";
    div.style.margin = "0px auto";
    div.appendChild(p);
    historyContainer.appendChild(div);
  });

document
  .getElementById("feniButtonHandler")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const feniInputFeild = getInputFieldValueById("feni-input-feild");
    const feniTextFeild = getTextFieldValueById("feni-total-add-money");

    if (isNaN(feniInputFeild)) {
      alert("failed this money pls try again.");
      return;
    }

    if (feniTextFeild > feniInputFeild) {
      alert("failed  try agaain.");
      return;
    }

    const totalAmount = feniInputFeild + feniTextFeild;
    document.getElementById("feni-total-add-money").innerText = totalAmount;
    alert("Congrasulations");

    const upTotalAmount = getTextFieldValueById("up-total-amount");
    const newTotalAmount = upTotalAmount - feniInputFeild;
    document.getElementById("up-total-amount").innerText = newTotalAmount;

    const historyContainer = document.getElementById("history-container");
    const div = document.createElement("div");
    const h3 = document.createElement("h3");
    h3.innerText = `${feniInputFeild} Taka is Donated for famine-2024 at Feni, Bangladesh`;
    h3.style.fontSize = "25px";
    h3.style.fontWeight = "600";
    div.appendChild(h3);
    const p = document.createElement("p");
    p.innerText = new Date();
    div.style.boxShadow = "10px 10px 5px gray";
    div.style.padding = "15px";
    div.style.width = "80%";
    div.style.margin = "0px auto";
    div.appendChild(p);
    historyContainer.appendChild(div);
  });
document
  .getElementById("quotaButtonHandler")
  .addEventListener("click", function () {
    const quotaInputFeild = getInputFieldValueById("quota-input-feild");
    const quotaTextFeild = getTextFieldValueById("quota-total-add-money");



    if (isNaN(quotaInputFeild)) {
      alert("Pls try again.");
      return;
    }
    if (quotaTextFeild > quotaTextFeild) {
      alert("faild try again.");
      return;
    }


    const totalAmount = quotaInputFeild + quotaTextFeild;
    document.getElementById("quota-total-add-money").innerText = totalAmount;
    alert("Congrasulations");

    const upTotalAmount = getTextFieldValueById("up-total-amount");
    const newTotalAmount = upTotalAmount - quotaInputFeild;
    document.getElementById("up-total-amount").innerText = newTotalAmount;

    const historyContainer = document.getElementById("history-container");
    const div = document.createElement("div");
    const h3 = document.createElement("h3");
    h3.innerText = `${quotaInputFeild} Taka is Donated for famine-2024 at Quota, Bangladesh`;
    h3.style.fontSize = "25px";
    h3.style.fontWeight = "600";
    div.appendChild(h3);
    const p = document.createElement("p");
    p.innerText = new Date();
    div.style.boxShadow = "10px 10px 5px gray";
    div.style.padding = "15px";
    div.style.width = "80%";
    div.style.margin = "0px auto";
    div.appendChild(p);
    historyContainer.appendChild(div);
  });
