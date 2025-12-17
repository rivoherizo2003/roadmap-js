var x = 1;
export function varInstruction() {
  // L'instruction var ayant une porté du contexte courant (inside function or outside)
  var x = 2;
  console.info(" declaration in block function");
  console.log("x=" + x); //2
}

console.info("declaration outside function");
console.log("x=" + x); //1

x = 12;

console.log("x re assign value = " + x);

console.log("Hoisting la remontée de variable");
xs = 23;

var xs;

console.info("variable declaration after xs=" + xs);

console.info("Let declaration");

console.log("============ END var instruction =============");

console.log("============ start let instruction ===========");

let x1 = 2;

if (x1 === 2) {
  let x1 = 1;

  console.log("x1 inside block if = " + x1);
}

console.log("x1 declared outside block if x1=" + x1);

// les portées de bloc avec let

export function varTest() {
  var x = 1;
  if (true) {
    var x = 2;
    console.log("vartest x=" + x); // 2
  }

  console.log("vartest outside if x =" + x); // 2
}

export function letTest() {
  let x = 1;
  if (true) {
    let x = 2;
    console.log("letTest x=" + x); // 2
  }
  console.log("letTest outside if x=" + x); //1
}

export function letAndVarLisibility() {
  var list = document.getElementById("list");
  list.classList.add("w-50");
  for (let i = 1; i <= 5; i++) {
    var item = document.createElement("li");
    item = styleLi(item);
    item.appendChild(document.createTextNode("Element " + i));

    item.onclick = function (ev) {
      console.log("Click sur l'element " + i + ".");
    };
    list.appendChild(item);
  }

  for (var i = 1; i <= 5; i++) {
    var item = document.createElement("li");
    item.appendChild(document.createTextNode("item " + i));
    item = styleLi(item);

    //IIFE (Immediate Invocation Function Expression)
    (function (i) {
      item.onclick = function (ev) {
        console.log("Item " + i + " a reçu un clic");
      };
    })(i);

    list.appendChild(item);
  }
}

function styleLi(item) {
  item.classList.add("mt-2");
  item.classList.add("border-1");
  item.classList.add("border-gray-200");
  return item;
}
