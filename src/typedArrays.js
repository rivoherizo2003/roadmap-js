export function int8Array() {
  const numbers = new Uint8Array([12, 23, 89, 255]);
  numbers.forEach((e) => {
    console.log(e);
  });
}

export function weirdLength() {
  let fruits = [];
  fruits[100] = "tomatoes";
  fruits[123] = "apple";
  console.log("fruits.length (the highest index) = " + fruits.length);
  let countElements = 0;
  for (let s in fruits) {
    countElements++;
  }

  console.log("number of elements in fruits => " + countElements);
}
