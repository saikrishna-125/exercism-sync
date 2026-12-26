// @ts-check
//
// The line above enables type checking for this file. Various IDEs interpret
// the @ts-check directive. It will give you helpful autocompletion when
// implementing this exercise.

/**
 * Determines how long it takes to prepare a certain juice.
 *
 * @param {string} name
 * @returns {number} time in minutes
 */
export function timeToMixJuice(name) {
  let timeMinutes = 0;
  switch (name) {
    case "Pure Strawberry Joy":
      timeMinutes = 0.5;
      break;
    case "Energizer":
    case "Green Garden":
      timeMinutes = 1.5;
      break;
    case "Tropical Island":
      timeMinutes = 3;
      break;
    case "All or Nothing":
      timeMinutes = 5;
      break;
    default:
      timeMinutes = 2.5;
  }

  return timeMinutes
}

/**
 * Calculates the number of limes that need to be cut
 * to reach a certain supply.
 *
 * @param {number} wedgesNeeded
 * @param {string[]} limes
 * @returns {number} number of limes cut
 */
export function limesToCut(wedgesNeeded, limes) {
  let index = 0;
  
  while (wedgesNeeded > 0 && index < limes.length) {
    let wedges = 0;
    
    switch(limes[index]) {
      case "small":
        wedges = 6;
        break;
      case "medium":
        wedges = 8;
        break;
      case "large":
        wedges = 10;
        break;
    }

    index++;
    wedgesNeeded -= wedges;
  }

  return index;
}

/**
 * Determines which juices still need to be prepared after the end of the shift.
 *
 * @param {number} timeLeft
 * @param {string[]} orders
 * @returns {string[]} remaining orders after the time is up
 */
export function remainingOrders(timeLeft, orders) {
  if (orders.length === 0) {
    return [];
  }

  let index = 0;
  
  do {
    timeLeft -= timeToMixJuice(orders.shift());
  } while (timeLeft > 0)

  return orders;
}
