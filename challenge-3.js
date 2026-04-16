function sortStringByNumbers(string) {
    let words = string.split(" ");
    words.sort((a, b) => {
      const numA = parseInt(a.match(/\d+/));
      const numB = parseInt(b.match(/\d+/));
      return numA - numB;
    });
    return words.join(" ");
  }

const string = "is2 Thi1s T4est 3a";

console.log(sortStringByNumbers(string));
