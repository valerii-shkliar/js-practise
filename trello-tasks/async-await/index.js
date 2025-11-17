const ACTIONS = {
  RESOLVE: 'resolve',
  REJECT: 'reject',
};

function sayHello(action, delay = 1000) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (action === 'resolve') {
        resolve('Hello, world!');
      }
      if (action === 'reject') {
        reject(new Error('Some error!'));
      }
      reject(new Error(`Unknown action: ${action}`));
    }, delay);
  });
}

async function run() {
  try {
    const greeting = await sayHello(ACTIONS.RESOLVE);
    console.log(greeting);
    await sayHello(ACTIONS.REJECT);
  } catch (error) {
    console.log('Caught error: ', error.message);
  }
}
run().catch(console.error);
