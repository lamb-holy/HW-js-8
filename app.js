// через for:
const friends = ['Mango', 'Poly', 'Kiwi', 'Ajax'];

var string = '';

for (var i = 0; i < friends.length; i++) {
    string += friends[i];

    if (i < friends.length - 1) {
        string += ', ';
    }
}

console.log(string);

// join:
const friends1 = ['Mango', 'Poly', 'Kiwi', 'Ajax'];

var string1 = friends.join(', ');

console.log(string);

// наступне завання...?
const cards = [
    "Карточка-1",
    "Карточка-2",
    "Карточка-3",
    "Карточка-4",
    "Карточка-5"
]

const cardToRemove = 'Карточка-3';
const index = cards.indexOf(cardToRemove);
cards.splice(index, 1);
console.log(cards);

const cardToInsert = 'Карточка-6';
cards.splice(2, 0, cardToInsert);
console.log(cards);

const cardToUpdate = 'Карточка-4';
const index1 = cards.indexOf(cardToUpdate);
cards.splice(index1, 1, 'Нова картка');
console.log(cards);