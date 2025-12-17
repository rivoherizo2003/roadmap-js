export function syntaxProto() {
  const o = {
    a: 1,
    b: 2,
    __proto__: {
      b: 3,
      c: 4,
    },
  };

  console.log("syntax prototype==========");
  console.log(o.a); //1
  console.log(o.b); //2

  console.log(o.c); //4

  console.log(o.d); //undefined
}

export function inheritsMethod() {
  const parent = {
    value: 2,
    method() {
      return this.value + 1;
    },
  };

  console.log("== inherits method ==== ");
  console.log("call from parent=" + parent.method()); //3

  const child = {
    __proto__: parent,
  };

  child.value = 3;
  console.log("call from child = " + child.method()); // 4

  console.log("parent value =" + parent.value); // ???
}
