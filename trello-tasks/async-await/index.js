async function sayHello(param) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (param === 'resolve') {
        return resolve('Hello, world!');
      }
      if (param === 'reject') {
        return reject(new Error('Some error!'));
      }
    }, 1000);
  });
}

async function run() {
  try {
    const res = await sayHello('resolve');
    console.log(res);
    await sayHello('reject');
  } catch (error) {
    console.log(error.message);
  }
}
run();
