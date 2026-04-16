const formatter = new Intl.ListFormat('en', { style: 'long', type: 'conjunction'});

function formatNames(names) {
    if (names.length === 0) {
    return "no one likes this";
    }

    if (names.length === 1) {
    return names[0] + " likes this";
    }

    if (names.length < 4) {
    return formatter.format(names) + " like this";
    }

    const remainingNames = names.length - 2;
    return names[0] + ", " + names[1] + " and " + remainingNames + " others like this";
}

const names = ["Alex", "Jacob", "Mark", "Max"]
console.log(formatNames(names));
