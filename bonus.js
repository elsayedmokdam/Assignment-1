/**
 * Creates a counter object with increment, decrement, and reset functionality.
 * @param {*} init The initial value for the counter.
 * @returns {Object} An object with increment, decrement, and reset methods.
 */
const createCounter = (init) => {
  let count = init;
  return {
    increment: () => {
      return ++count;
    },
    decrement: () => {
      return --count;
    },
    reset: () => {
      return (count = init);
    },
  };
};

const counter = createCounter(5);
console.log(counter.increment()); // 6
console.log(counter.reset()); // 5
console.log(counter.decrement()); // 4
