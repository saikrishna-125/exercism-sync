/// <reference path="./global.d.ts" />
// @ts-check

/**
 * Implement the functions needed to solve the exercise here.
 * Do not forget to export them so they are available for the
 * tests. Here an example of the syntax as reminder:
 *
 * export function yourFunction(...) {
 *   ...
 * }
 */


export function cookingStatus(remainingTime) {
  if (remainingTime === undefined) {
    return "You forgot to set the timer.";
  } else if (remainingTime === 0) {
    return "Lasagna is done.";
  } else {
    return "Not done, please wait.";
  }
}

export function preparationTime(layers, avgPrepTime=2) {
  return layers.length*avgPrepTime;
}

export function quantities(layers) {
  let quantity = {"noodles": 0, "sauce": 0};

  for (let layer of layers) {
    if (layer === "noodles") {
      quantity[layer] = quantity[layer] ? quantity[layer] + 50 : 50
    }
  
    else if (layer === "sauce") {
      quantity[layer] = quantity[layer] ? quantity[layer] + 0.2 : 0.2
    }
  }

  return quantity;
}

export function addSecretIngredient(friendsList, myList) {
  myList.push(friendsList[friendsList.length-1]);
}

export function scaleRecipe(recipe, portionCount) {
  let recipePortioned = {...recipe};
  for (let item in recipePortioned) {
    recipePortioned[item] *= (portionCount / 2)
  }

  return recipePortioned;
}