//
// This is only a SKELETON file for the 'Line Up' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const format = (name, number) => {
  let text = ""
  if (number%10 === 1 && number%100 != 11) {
    text = "st";
  } 
  else if (number%10 === 2 && number%100 != 12) {
    text = "nd";
  }
  else if (number%10 === 3 && number%100 != 13) {
    text = "rd";
  } 
  else {
    text = "th";
  }

  return `${name}, you are the ${number}${text} customer we serve today. Thank you!`;
};
