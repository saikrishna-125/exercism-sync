/// <reference path="./global.d.ts" />
//
// @ts-check

/**
 * Determine the price of the pizza given the pizza and optional extras
 *
 * @param {Pizza} pizza name of the pizza to be made
 * @param {Extra[]} extras list of extras
 *
 * @returns {number} the price of the pizza
 */
export function pizzaPrice(pizza, ...extras) {

  
  if (extras.length > 0) {
    return (extras.pop() === "ExtraSauce" ? 1 : 2) + pizzaPrice(pizza, ...extras);
  }

  const pizzaPrices = {"Margherita": 7, "Caprese": 9, "Formaggio": 10};

  return pizzaPrices[pizza];
}

/**
 * Calculate the price of the total order, given individual orders
 *
 * (HINT: For this exercise, you can take a look at the supplied "global.d.ts" file
 * for a more info about the type definitions used)
 *
 * @param {PizzaOrder[]} pizzaOrders a list of pizza orders
 * @returns {number} the price of the total order
 */
export function orderPrice(pizzaOrders) {
  
  // if (pizzaOrders.length > 0) {
  //   let order = pizzaOrders.pop()
  //   return pizzaPrice(order.pizza, ...order.extras) + orderPrice(pizzaOrders);
  // }

  // return 0;

  return pizzaOrders.reduce((total, order) => total + pizzaPrice(order.pizza, ...order.extras), 0);
}
