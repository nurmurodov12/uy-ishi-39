// const array = [['name', 'BMW'], ['speed', '500'], ['color', 'black'], ['price', '$100k'], ['hp', '200hp']]
// const newArr = []



// for (let i of array) {
//     let [key, value] = i
//     newArr.push([key, value + " of car"])
// }
// let obj = Object.fromEntries(newArr)
// console.log(obj);

// const user = {
//     name: "Temur",
//     age: 12,
// }

// const user2 = {
//     role: "deve",
//     exper: 12,
//     __proto__: user
// }

// console.log(user2.age);

// function Person(name, age, job) {
//     this.name = name
//     this.age = age
//     this.job = job
// }

// Person.prototype.sayHi = function() {
//     let arr = []
//     arr.push(`${this.name} ${this.age} ${this.job}`)
//     return arr
// }
// const userObj = new Person("temur", 16, "deve")



// console.log(userObj.sayHi());


// Array.prototype.meningMapim = function(callback) {
//     callback(10, 20, 30)

// }

// const res = arr.meningMapim((value, index, array) => {
//     console.log(value, index, array);

// })

// map

// const arr = [1, 2, 3, 4]

// Array.prototype.meningMapim = function(callback) {
//     const newArr = []
//     for (let i = 0; i < this.length; i++) {
//         let push = callback(this[i], i, this)
//         newArr.push(push)
//     }  

//     return newArr
// }
// const res = arr.meningMapim((value, index, array) => {
//     return  
// })
// console.log(res);








// vazifa masala

// String
// 1-masala

String.prototype.trm = function () {
    return this.trim()
}
// const text = "      salom      "
// console.log(text.trm());  

// 2-masala
String.prototype.upperCase = function () {
    return this.toUpperCase()
}
// const text = "salom"
// console.log(text.upperCase());

// 3-masala
String.prototype.has = function (chick) {
    return this.includes(chick)
}
// const text = "salom dunyo" 
// console.log(text.has("dir"));

// 4-masala
String.prototype.cut = function (start, finish) {
    let res = this.slice(start, finish)
    return res
}
// const text = "salom"
// console.log(text.cut(1, 5));

// 5-masala
String.prototype.rpt = function (rep) {
    return this.repeat(rep)
}
// const text = "s"
// console.log(text.rpt(3));

// Number
// 1-masala
Number.prototype.fixed = function (finish) {
    return this.toFixed(finish)
}
// const number = 3.1442555
// console.log(number.fixed(1));

// 2-masala
Number.prototype.rnd = function (number) {
    return Math.round(this)
}
// const num = 5.45 
// console.log(num.rnd());

// 3-masala
Number.prototype.sqr = function () {
    if (Math.sqrt(num) % 1 == 0) {
        return true
    } else {
        return false
    }
}

// const num = 81
// console.log(num.sqr());
// 4-masala
// Number.prototype.sum = function() {
//     const numStr = this.toString()
//     const strArr = numStr.split("")
//     let arrNum = []
//     let sum = 0
//     for (let i of strArr) {

//         arrNum.push(Number(i))
//     }

//     for (let i of arrNum) {
//         sum += i
//     }
//     return sum
// }

// const num = 456
// console.log(num.sum());

// 5-masala
// Number.prototype.count = function () {
//     const numStr = this.toString()
//     const strArr = numStr.split("")
//     let count = 0
//     for (let i = 0; i < strArr.length; i++) {
//         count++
//     }
//     return count + " xonali"
// }
// const num = 1000
// console.log(num.count());


// String
// 1 - masala
// Array.prototype.customMap = function (callback) {
//     let arr = []

//     for (let i = 0; i < this.length; i++) {
//         let push = callback(this[i], i, this)
//         arr.push(push)
//     }
//     return arr
// }

// const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// const res = array.customMap((val, index, arr) => {
//     return val * 2
// })
// console.log(res);


// 2-masala
// Array.prototype.customEvery = function (callback) {
//     for (let i = 0; i < this.length; i++) {
//         if (callback(this[i], i, this)) {
//             return true
//         } else {
//             return false
//         }
//     }
// }

// const res = array.customEvery((val, index, arr) => {
//     return val % 2 == 0
// })
// console.log(res ? "bor" : "yuq");


// Filter method
// Array.prototype.customFilter = function (callback) {
//     let arr = []

//     for (let i = 0; i < this.length; i++) {
//         if (callback(this[i], i, this)) {
//             arr.push(this[i])
//         }
//     }

//     return arr
// }
// const res = array.customFilter((val, index, arr) =>{
//     return
// })
// console.log(res);


// 3-masala
// Array.prototype.customReduce = function (callback) {

// }
// const res = array.customReduce((acc, val) => {
//     return acc
// })

// 4-masala
// Array.prototype.customFind = function (callback) {
//     for (let i = 0; i < this.length; i++) {
//         if ( callback(this[i], i, this) ) {
//             return this[i]
//         }  
//     }
//     return undefined
// }



// const res = array.customFind((val, index, arr) => {
//     return val == 2
// })
// console.log(res);

// 5-masala
// Array.prototype.customFindIndex = function (callback) {
//     for (let i = 0; i < this.length; i++) {
//         if (callback(this[i], i, this)) {
//             return i
//         }
//     }

//     return undefined
// }

// const res = array.customFindIndex((val, index, array) => {
//     return val == 11
// })
// console.log(res);

// 6-masala
// Array.prototype.customSplice = function(start, finish, val) {
//     return this.splice(start, finish, val)
// }
// console.log(array.customSplice(4, 6, "salom"));

// Constructor
// 1
// function Animal(name, speed, limitAge) {
//     this.name = name
//     this.speed = speed
//     this.limitAge = limitAge
// }
// const res = new Animal("it", "20km/s", 40)

// Animal.prototype.fullInfo = function () {
//     return `ism: ${this.name}, speed ${this.speed}, limitage ${this.limitAge}`
// }

// console.log(res.fullInfo())

// 2
// function Student(name, course, years, university) {
//     this.name = name
//     this.course = course
//     this.years = years
//     this.university = university
// }

// const res = new Student("Temur", "frontend react js", 2, "najot talim")
// Student.prototype.leftYears = function () {
//     return 4 - this.years
// }

// console.log(res.leftYears());

// 3 
// function Person(name, age, currentYear) {
//     this.name = name
//     this.age = age
//     this.currentYear = currentYear
// }

// const res = new Person("temur", 16, 2026)

// Person.prototype.getBirthYear = function() {
//     return this.currentYear - this.age - 1
// }
// console.log(res.getBirthYear());

// 4
// function Employee(name, salary, workName) {
//     this.name = name
//     this.salary = salary
//     this.workName = workName
// }
// const res = new Employee("temur", 2000, "developer")
// Employee.prototype.increaseSalary = function (percent) {
//     return this.salary + (this.salary * percent / 100)
// }
// console.log(res.increaseSalary(10));

// 5
// function Rectangle(width, height) {
//     this.width = width
//     this.height = height
// }
// const res = new Rectangle(100, 100)
// Rectangle.prototype.getArea = function(a, b, c) {
//     return a + b + c
// }

// Rectangle.prototype.getPerimetr  = function(b, h) {
//     return 1 / 2 * b * h 
// }

// console.log(res.getArea(10, 20, 30));
// console.log(res.getPerimetr(4, 3));

const array = [1, 2, 3, 4, 5, 6, 7, 8,]
Array.prototype.eve = function (callback) {
    for (let i = 0; i < this.length; i++) {
        if (!(callback(this[i], i, this))){
            return false
        }
    }
    return true
}
const res = array.eve((val, ind, arr) => {
    return val >= 1
})
console.log(res);
