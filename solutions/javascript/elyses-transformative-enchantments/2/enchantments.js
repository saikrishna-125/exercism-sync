// @ts-check

/**
 * Double every card in the deck.
 *
 * @param {number[]} deck
 *
 * @returns {number[]} deck with every card doubled
 */
export function seeingDouble(deck) {
  return deck.map(card => card*2);
}

/**
 *  Creates triplicates of every 3 found in the deck.
 *
 * @param {number[]} deck
 *
 * @returns {number[]} deck with triplicate 3s
 */
export function threeOfEachThree(deck) {
  return deck.reduce((acc, card) => {
    if (card === 3) {
      acc.push(3, 3, 3)
    }
    else {
      acc.push(card);
    }
    return acc;
  }, [])
}

/**
 * Extracts the middle two cards from a deck.
 * Assumes a deck is always 10 cards.
 *
 * @param {number[]} deck of 10 cards
 *
 * @returns {number[]} deck with only two middle cards
 */
export function middleTwo(deck) {
  if (deck.length%2 === 0) {
      return deck.slice(deck.length/2 - 1, deck.length/2 + 1);
  }

  return deck.slice(Math.floor(deck.length/2));
}

/**
 * Moves the outside two cards to the middle.
 *
 * @param {number[]} deck with even number of cards
 *
 * @returns {number[]} transformed deck
 */

export function sandwichTrick(deck) {
  // return [...deck.slice(1, deck.length/2), deck[deck.length-1], deck[0], ...deck.slice(deck.length/2, deck.length-1)]

  // let result = deck.slice(1, deck.length-1);
  // result.splice(deck.length/2 - 1, 0, ...deck.slice(-1), deck[0]);

  // console.log(result);
  // return result;

  let mid = deck.length/2;
  
  deck.splice(mid, 0, deck.pop());
  console.log(deck);
  deck.splice(mid, 0, deck.shift())
  console.log(deck);


  return deck;
}

/**
 * Removes every card from the deck except 2s.
 *
 * @param {number[]} deck
 *
 * @returns {number[]} deck with only 2s
 */
export function twoIsSpecial(deck) {
  return deck.filter(card => card===2);
}

/**
 * Returns a perfectly order deck from lowest to highest.
 *
 * @param {number[]} deck shuffled deck
 *
 * @returns {number[]} ordered deck
 */
export function perfectlyOrdered(deck) {
  deck.sort((a, b) => a-b);

  return deck;
}

/**
 * Reorders the deck so that the top card ends up at the bottom.
 *
 * @param {number[]} deck
 *
 * @returns {number[]} reordered deck
 */
export function reorder(deck) {
  deck.reverse();
  return deck;
}
