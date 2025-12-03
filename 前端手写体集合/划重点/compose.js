function compose(...fns) {
  if (fns.length === 0) {
    return (arg) => arg;
  }
  if (fns.length === 1) {
    return fns[0];
  }
  return function (arg) {
    return fns.reduceRight((acc, fn) => acc.then(fn), Promise.resolve(arg));
  };
}

// 使用示例
const fn = compose(
  (x) => Promise.resolve(x + 1),
  (x) => Promise.resolve(x * 2),
  (x) => new Promise((resolve) => setTimeout(() => resolve(x - 3), 0))
);

fn(5).then(console.log); // 输出结果
