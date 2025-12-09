let vip = false;
let age = 17;

document.getElementById("enterBtn").addEventListener("click", function () {
  age = document.getElementById("age").value;
  vip = document.getElementById("vip").checked;

  if (age >= 18) {
    alert("Access granted");
  } else {
    alert("Access denied");
  }

  if (vip) {
    alert("Welcome in my best VIP customer :)");
  }
});
