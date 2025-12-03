Promise.myAllSettled = function (promises) {
  return new Promise((resolve) => {
    const results = [];
    let completed = 0;

    promises.forEach((promise, index) => {
      Promise.resolve(promise)
        .then((value) => (results[index] = { status: 'fulfilled', value }))
        .catch((reason) => (results[index] = { status: 'rejected', reason }))
        .finally(() => {
          completed++;
          if (completed === promises.length) {
            resolve(results);
          }
        });
    });
  });
};

// 使用示例
const promises = [Promise.resolve(1), Promise.reject('error'), Promise.resolve(3)];

Promise.myAllSettled(promises).then((results) => {
  console.log(results);
  // [
  //   { status: "fulfilled", value: 1 },
  //   { status: "rejected", reason: "error" },
  //   { status: "fulfilled", value: 3 },
  // ]
});

function myAllSettled(promises) {
  let ans = Array(promises.length);
  let count = 1;
  return new Promise((resolve) =>
    promises.forEach((promise, index) => {
      Promise.resolve(promise)
        .then((value) => (ans[index] = { status: 'fulfilled', value: value }))
        .catch((reason) => (ans[index] = { status: 'rejected', reason: reason }))
        .finally(() => {
          count++;
          if (count === promises.length) resolve(ans);
        });
    })
  );
}

myAllSettled(promises).then((results) => {
  console.log(results);
});
