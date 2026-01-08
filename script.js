document.getElementById('orderBtn').addEventListener('click', function(){
  alert('new items coming soon...')
});
let buttons=document.querySelectorAll(".addBtn");
buttons.forEach(function (btn) {
  btn.addEventListener("click", function(){
    btn.innerText='Added';
  });
});
document.getElementById("submitBtn").addEventListener("click", function () {
  let name = document.getElementById("name").value;

  if (name === "") {
    document.getElementById("result").Placeholder =
      "Please enter your name";
  } else {
    document.getElementById("result").innerText =
      "Thanks for ordering, " + name + " 🍽️";
  }
});