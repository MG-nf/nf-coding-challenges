function findMissingLetter(letters) {
    let missing = null;
    for (let i = 0; i < letters.length - 1; i++) {
      const currentAscii = letters[i].charCodeAt(0);
      const nextAscii = letters[i + 1].charCodeAt(0);
      if (nextAscii !== currentAscii + 1) {
        missing = String.fromCharCode(currentAscii + 1)
      }
    }
    return missing ? "missing letter: " + missing : "no missing letter"
  }

const letters = ['a','b','c','d','f'];

console.log(findMissingLetter(letters));
