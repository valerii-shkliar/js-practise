const promiseResolved = new Promise((resolve) => {
  return setTimeout(() => {
    resolve('Promise resolved!');
  }, 2000);
});
promiseResolved.then((res) => {
  console.log(res);
});

const promiseRejected = new Promise((reject) => {
  return setTimeout(() => {
    reject('Promise rejected!');
  }, 2000);
});
promiseRejected
  .then((res) => {
    console.log(res);
  })
  .catch((error) => {
    console.log(error);
  });
