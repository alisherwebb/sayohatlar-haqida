function fn(son1) {
  return function (son2) {
    return [[son1 * 2, () => son2 * 2]];
  };
}

const [a, b] = fn(2)(3)[0];
console.log(a + b()); // 4 + 6 = 10
