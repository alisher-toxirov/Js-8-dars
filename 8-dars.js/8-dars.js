//Array methods

const arr = [1 , 2 , 3]

//push = arrayga yangi elemant qoshish (oxiriga)

arr.push(4)
console.log(arr);

//pop - arrayning oxirigi elementini ochiradi

arr.pop()
console.log(arr);

//unshift - arrayga yangi elemant qoshish (boshiga)

arr.unshift(0)
console.log(arr);

//shift - arrayning boshidagi elementini ochiradi

arr.shift()
console.log(arr);

//delete - index boyicha array elemantlarini ochiradi

// delete arr[0]
// console.log(arr);

//slice - array elemantlarini index boyicha nusxalaydi

const ne = [5,6,7]
// console.log(ne);

//splice - array elemantlarini index boyicha ozgartiradi

arr.splice(0 , 3 , 6 , 7)
console.log(arr);

//join - qoshish

console.log(arr.join(''));

//concat - ikki arrayni birlashtiradi
const newArray = arr.concat(ne)

// reverse - massivni aylantiradi
console.log(arr.reverse());

