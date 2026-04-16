function maskInput(input) {
    const unmaskedChars = input.slice(-4);
    return unmaskedChars.padStart(input.length, "#");
  }

const input = "4556364607935616";

console.log(maskInput(input));
