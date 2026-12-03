
function calculate() {
  let name = document.getElementById("name").value;

  let a = Number(document.getElementById("m1").value);
  let b = Number(document.getElementById("m2").value);
  let c = Number(document.getElementById("m3").value);
  let d = Number(document.getElementById("m4").value);
  let e = Number(document.getElementById("m5").value);

  let marks = [a, b, c, d, e];

  if (!name || marks.some(x => !Number.isFinite(x) || x < 0 || x > 100) ||
      marks.some(x => document.getElementById("m" + (marks.indexOf(x) + 1)).value === "")) {
    document.getElementById("result").innerHTML =
      "Enter a name and marks from 0 to 100.";
    return;
  }

  let total = a + b + c + d + e;
  let percentage = total / 5;
  let grade = percentage >= 90 ? "A" :
              percentage >= 75 ? "B" :
              percentage >= 50 ? "C" : "Needs improvement";

  document.getElementById("result").innerHTML =
    "Name: " + name +
    "<br>Total: " + total + "/500" +
    "<br>Percentage: " + percentage + "%" +
    "<br>Grade: " + grade;
}
