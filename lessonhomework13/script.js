// ტემპერატურის კონვერტაცია prompt()-ით
let celsius = prompt("შეიყვანეთ ამინდის ტემპერატურა ცელსიუსში:");

if (celsius !== null && celsius.trim() !== "") {
  let fahrenheit = (parseFloat(celsius) * 9 / 5) + 32;
  alert(`მოგზაურობისთვის ტემპერატურაა: ${fahrenheit.toFixed(2)} ფარენჰეიტი`);
}

// HTML ელემენტების მოძებნა
const infoParagraph = document.getElementById("info");
const updateBtn = document.getElementById("updateBtn");
const extraInfo = document.getElementById("extraInfo");
const linkContainer = document.getElementById("linkContainer");

updateBtn.addEventListener("click", () => {
  // ღილაკის spin ანიმაცია
  updateBtn.classList.add("spin");
  setTimeout(() => updateBtn.classList.remove("spin"), 1000);

  // infoParagraph განახლება
  infoParagraph.innerHTML = "მოემზადე ახალი თავგადასავლებისთვის! 🌍";

  // extraInfo განახლება
  extraInfo.textContent = "სასურველია წინასწარ შეამოწმოთ ამინდი და დაგეგმოთ მოგზაურობა.";

  // linkContainer — მხოლოდ ერთხელ ლინკის დამატება
  if (!document.getElementById("travelLink")) {
    const link = document.createElement("a");
    link.href = "https://www.youtube.com/watch?v=7PMcO1uViO4";
    link.id = "travelLink";
    link.target = "_blank";
    link.textContent = "მოგზაურობის რჩევები";
    linkContainer.appendChild(link);
  }
});
