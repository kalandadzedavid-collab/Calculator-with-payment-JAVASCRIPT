const keys = document.querySelectorAll(".key");
const display = document.querySelector("#display");
const delBtn = document.querySelector(".del");
const resetBtn = document.querySelector(".reset");
const resultBtn = document.querySelector(".result");
const theme = document.querySelector(".theme");
const themeBtn = document.querySelector(".themebtn");
const bodyElement = document.querySelector("body");
const keyboard = document.querySelector(".keyboard");
const h1Text = document.querySelector(".h1");
const paraText = document.querySelector(".paratext");
const modal = document.querySelector(".modal");
const modalCloseBtn = document.querySelector(".closeBtn");
let isPayment = false;

for (let key of keys) {
  key.addEventListener("click", () => {
    clearDisplay();
    let value = key.value;
    display.value += value;
  });
}

delBtn.addEventListener("click", () => {
  clearDisplay();
  display.value = display.value.slice(0, -1);
});

resetBtn.addEventListener("click", () => {
  display.value = "";
});

resultBtn.addEventListener("click", () => {
  if (isPayment) {
    try {
      display.value = eval(display.value);
    } catch {
      display.value = "error";
    }
  } else {
    modal.classList.remove("hidden");
  }
});

modalCloseBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});

function clearDisplay() {
  if (
    display.value === "error" ||
    display.value === "NaN" ||
    display.value === "Infinity" ||
    display.value === "undefined"
  ) {
    display.value = "";
  }
}

// let num = 0;
theme.addEventListener("click", () => {
  //   num++;
  //   if (num == 1) {
  //     bodyElement.classList.remove("demothirdstyle");
  //     bodyElement.classList.add("demofirststyle");
  //   } else if (num == 2) {
  //     bodyElement.classList.remove("demofirststyle");
  //     bodyElement.classList.add("demosecondstyle");
  //   } else {
  //     bodyElement.classList.remove("demosecondstyle");
  //     bodyElement.classList.add("demothirdstyle");
  //     num = 0;
  //   }
  //   console.log(num);

  bodyElement.classList.toggle("bodybckg");
  display.classList.toggle("displaywhite");
  display.classList.toggle("textblack");
  paraText.classList.toggle("textblack");
  h1Text.classList.toggle("textblack");
  themeBtn.classList.toggle("justifyend");
  themeBtn.classList.toggle("btnandformbg");
  keyboard.classList.toggle("btnandformbg");
  delBtn.classList.toggle("btnlightcol");
  resetBtn.classList.toggle("btnlightcol");
});
