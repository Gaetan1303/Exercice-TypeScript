// ==========================================
// CHAPITRE 1 – CLASSE ET INSTANCE
// ==========================================

// Exercice 1
class Person1 {
    firstName: string = "";
    lastName: string = "";

    sayHello() {
        console.log(`Bonjour, je suis ${this.firstName} ${this.lastName}`);
    }
}
const p1 = new Person1();
p1.firstName = "Jean";
p1.lastName = "Dupont";
p1.sayHello();

// Exercice 2
class Person2 {
    firstName: string = "";
    lastName: string = "";
    age: number = 0;

    showInfo() {
        console.log(`${this.firstName} ${this.lastName}, ${this.age} ans`);
    }
}
const p2 = new Person2();
p2.firstName = "Marie";
p2.lastName = "Martin";
p2.age = 25;
p2.showInfo();

// Exercice 3
class Animal {
    species: string = "";
    makeSound() {
        console.log(this.species === "chien" ? "Woof!" : "Miaou!");
    }
}
const a1 = new Animal();
a1.species = "chien";
a1.makeSound();

// Exercice 4
class Book1 {
    title: string = "";
    author: string = "";
}
const b1 = new Book1();
b1.title = "1984";
b1.author = "George Orwell";
const b2 = new Book1();
b2.title = "Le Petit Prince";
b2.author = "Antoine de Saint-Exupéry";
console.log(b1, b2);

// Exercice 5
class Rectangle {
    width: number = 0;
    height: number = 0;
    getArea() {
        console.log(`Aire: ${this.width * this.height}`);
    }
}
const r1 = new Rectangle();
r1.width = 10;
r1.height = 5;
r1.getArea();

// Exercice 6
class Student1 {
    name: string = "";
    grade: number = 0;
    displayStudent() {
        console.log(`Élève: ${this.name}, Note: ${this.grade}`);
    }
}
const s1 = new Student1();
s1.name = "Alice";
s1.grade = 15;
s1.displayStudent();

// Exercice 7
class Movie1 {
    title: string = "";
    year: number = 0;
    getInfo() {
        console.log(`Film: ${this.title} (${this.year})`);
    }
}
const m1 = new Movie1();
m1.title = "Inception";
m1.year = 2010;
m1.getInfo();

// Exercice 8
class Product1 {
    name: string = "";
    price: number = 0;
}
const prod1 = new Product1();
prod1.name = "Laptop";
prod1.price = 999;
const prod2 = new Product1();
prod2.name = "Souris";
prod2.price = 25;
console.log(`${prod1.name}: ${prod1.price}€`);
console.log(`${prod2.name}: ${prod2.price}€`);

// Exercice 9
class City1 {
    name: string = "";
    population: number = 0;
    describe() {
        console.log(`${this.name} a ${this.population} habitants.`);
    }
}
const c1 = new City1();
c1.name = "Paris";
c1.population = 2161000;
c1.describe();

// Exercice 10
class Computer1 {
    brand: string = "";
    ram: number = 0;
}
const comp1 = new Computer1();
comp1.brand = "Dell";
comp1.ram = 16;
console.log(`Ordinateur: ${comp1.brand}, RAM: ${comp1.ram}GB`);

// ==========================================
// CHAPITRE 2 – CONSTRUCTOR
// ==========================================

// Exercice 1
class Person3 {
    firstName: string;
    lastName: string;
    constructor(firstName: string, lastName: string) {
        this.firstName = firstName;
        this.lastName = lastName;
    }
    sayHello() {
        console.log(`Bonjour, je suis ${this.firstName} ${this.lastName}`);
    }
}
const p3 = new Person3("Jean", "Dupont");
p3.sayHello();

// Exercice 2
class Car1 {
    brand: string;
    year: number;
    constructor(brand: string, year: number) {
        this.brand = brand;
        this.year = year;
    }
    showInfo() {
        console.log(`Voiture: ${this.brand} (${this.year})`);
    }
}
const car1 = new Car1("Toyota", 2022);
car1.showInfo();

// Exercice 3
class Dog1 {
    name: string;
    breed: string;
    constructor(name: string, breed: string) {
        this.name = name;
        this.breed = breed;
    }
    bark() {
        console.log(`${this.name} dit: Wouaf!`);
    }
}
const d1 = new Dog1("Rex", "Labrador");
d1.bark();

// Exercice 4
class Circle1 {
    radius: number;
    constructor(radius: number) {
        this.radius = radius;
    }
    getPerimeter() {
        console.log(`Périmètre: ${2 * Math.PI * this.radius}`);
    }
}
const circle1 = new Circle1(5);
circle1.getPerimeter();

// Exercice 5
class User1 {
    username: string;
    email: string;
    constructor(username: string, email: string) {
        this.username = username;
        this.email = email;
    }
}
const u1 = new User1("john_doe", "john@example.com");
console.log(u1);

// Exercice 6
class Course1 {
    title: string;
    duration: number;
    constructor(title: string, duration: number) {
        this.title = title;
        this.duration = duration;
    }
    describeCourse() {
        console.log(`Cours: ${this.title}, Durée: ${this.duration}h`);
    }
}
const course1 = new Course1("TypeScript", 40);
course1.describeCourse();

// Exercice 7
class Laptop1 {
    brand: string;
    processor: string;
    price: number;
    constructor(brand: string, processor: string, price: number) {
        this.brand = brand;
        this.processor = processor;
        this.price = price;
    }
}
const lap1 = new Laptop1("Apple", "M2", 1500);
console.log(lap1);

// Exercice 8
class Book2 {
    title: string;
    author: string;
    pages: number;
    constructor(title: string, author: string, pages: number) {
        this.title = title;
        this.author = author;
        this.pages = pages;
    }
    summary() {
        console.log(`"${this.title}" par ${this.author}, ${this.pages} pages`);
    }
}
const book2 = new Book2("1984", "George Orwell", 328);
book2.summary();

// Exercice 9
class Employee1 {
    name: string;
    position: string;
    salary: number;
    constructor(name: string, position: string, salary: number) {
        this.name = name;
        this.position = position;
        this.salary = salary;
    }
    introduce() {
        console.log(`Je suis ${this.name}, ${this.position}`);
    }
}
const e1 = new Employee1("Marie", "Développeuse", 45000);
e1.introduce();

// Exercice 10
class Plane1 {
    model: string;
    capacity: number;
    constructor(model: string, capacity: number) {
        this.model = model;
        this.capacity = capacity;
    }
    fly() {
        console.log(`L'avion ${this.model} décolle avec ${this.capacity} passagers!`);
    }
}
const plane1 = new Plane1("Boeing 737", 180);
plane1.fly();

// ==========================================
// CHAPITRE 3 – PUBLIC ET PRIVATE
// ==========================================

// Exercice 1
class BankAccount1 {
    private balance: number;
    constructor(initialBalance: number) {
        this.balance = initialBalance;
    }
    showBalance() {
        console.log(`Solde: ${this.balance}€`);
    }
}
const ba1 = new BankAccount1(1000);
ba1.showBalance();

// Exercice 2
class SafeBox1 {
    private secretCode: string;
    constructor(code: string) {
        this.secretCode = code;
    }
    open(code: string) {
        console.log(code === this.secretCode ? "Coffre ouvert!" : "Code incorrect!");
    }
}
const sb1 = new SafeBox1("1234");
sb1.open("1234");
sb1.open("0000");

// Exercice 3
class Email1 {
    private content: string;
    constructor(content: string) {
        this.content = content;
    }
    read() {
        console.log(`Email: ${this.content}`);
    }
}
const em1 = new Email1("Bonjour, comment allez-vous?");
em1.read();

// Exercice 4
class Thermostat1 {
    private temperature: number;
    constructor(temperature: number) {
        this.temperature = temperature;
    }
    showTemperature() {
        console.log(`Température: ${this.temperature}°C`);
    }
}
const th1 = new Thermostat1(22);
th1.showTemperature();

// Exercice 5
class Door1 {
    private isLocked: boolean;
    constructor() {
        this.isLocked = true;
    }
    unlock() {
        this.isLocked = false;
        console.log("Porte déverrouillée");
    }
    lock() {
        this.isLocked = true;
        console.log("Porte verrouillée");
    }
}
const door1 = new Door1();
door1.unlock();
door1.lock();

// Exercice 6
class Score1 {
    private points: number;
    constructor() {
        this.points = 0;
    }
    addPoints(value: number) {
        this.points += value;
    }
    showScore() {
        console.log(`Score: ${this.points}`);
    }
}
const sc1 = new Score1();
sc1.addPoints(10);
sc1.addPoints(5);
sc1.showScore();

// Exercice 7
class Light1 {
    private isOn: boolean;
    constructor() {
        this.isOn = false;
    }
    turnOn() {
        this.isOn = true;
        console.log("Lumière allumée");
    }
    turnOff() {
        this.isOn = false;
        console.log("Lumière éteinte");
    }
}
const light1 = new Light1();
light1.turnOn();
light1.turnOff();

// Exercice 8
class Car2 {
    private speed: number;
    constructor() {
        this.speed = 0;
    }
    showSpeed() {
        console.log(`Vitesse: ${this.speed} km/h`);
    }
}
const car2 = new Car2();
car2.showSpeed();

// Exercice 9
class Password1 {
    private value: string;
    constructor(password: string) {
        this.value = password;
    }
    check(password: string) {
        return password === this.value;
    }
}
const pw1 = new Password1("secret123");
console.log(pw1.check("secret123"));
console.log(pw1.check("wrong"));

// Exercice 10
class Wallet1 {
    private money: number;
    constructor() {
        this.money = 0;
    }
    addMoney(amount: number) {
        this.money += amount;
    }
    showMoney() {
        console.log(`Argent: ${this.money}€`);
    }
}
const w1 = new Wallet1();
w1.addMoney(50);
w1.addMoney(20);
w1.showMoney();

// ==========================================
// CHAPITRE 4 – CONSTRUCTOR, PUBLIC, PRIVATE, SETTER & GETTER
// ==========================================

// Exercice 1
class User2 {
    public username: string;
    private password: string;
    constructor(username: string, password: string) {
        this.username = username;
        this.password = password;
    }
    checkPassword(pass: string) {
        return pass === this.password;
    }
}
const u2 = new User2("john", "secret123");
console.log(u2.checkPassword("secret123"));

// Exercice 2
class Car3 {
    private brand: string;
    private speed: number;
    constructor(brand: string) {
        this.brand = brand;
        this.speed = 0;
    }
    setSpeed(newSpeed: number) {
        this.speed = newSpeed;
    }
    getSpeed() {
        return this.speed;
    }
}
const c3 = new Car3("Toyota");
c3.setSpeed(100);
console.log(c3.getSpeed());

// Exercice 3
class Student2 {
    public name: string;
    private average: number;
    constructor(name: string) {
        this.name = name;
        this.average = 0;
    }
    setAverage(value: number) {
        this.average = value;
    }
    getAverage() {
        return this.average;
    }
}
const s2 = new Student2("Alice");
s2.setAverage(15);
console.log(s2.getAverage());

// Exercice 4
class Account1 {
    private balance: number;
    constructor() {
        this.balance = 0;
    }
    deposit(amount: number) {
        this.balance += amount;
    }
    getBalance() {
        return this.balance;
    }
}
const acc1 = new Account1();
acc1.deposit(100);
console.log(acc1.getBalance());

// Exercice 5
class Book3 {
    public title: string;
    private price: number;
    constructor(title: string, price: number) {
        this.title = title;
        this.price = price;
    }
    setPrice(newPrice: number) {
        this.price = newPrice;
    }
    getPrice() {
        return this.price;
    }
}
const b3 = new Book3("1984", 15);
b3.setPrice(20);
console.log(b3.getPrice());

// Exercice 6
class Laptop2 {
    private brand: string;
    private batteryLevel: number;
    constructor(brand: string) {
        this.brand = brand;
        this.batteryLevel = 100;
    }
    increaseBattery(amount: number) {
        this.batteryLevel = Math.min(100, this.batteryLevel + amount);
    }
    decreaseBattery(amount: number) {
        this.batteryLevel = Math.max(0, this.batteryLevel - amount);
    }
    getBatteryLevel() {
        return this.batteryLevel;
    }
}
const l2 = new Laptop2("Dell");
l2.decreaseBattery(20);
l2.increaseBattery(10);
console.log(l2.getBatteryLevel());

// Exercice 7
class Person4 {
    private name: string;
    private age: number;
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
    setAge(newAge: number) {
        this.age = newAge;
    }
    getAge() {
        return this.age;
    }
}
const p4 = new Person4("Jean", 30);
p4.setAge(31);
console.log(p4.getAge());

// Exercice 8
class Phone1 {
    private number: string;
    public owner: string;
    constructor(owner: string) {
        this.owner = owner;
        this.number = "";
    }
    setNumber(newNumber: string) {
        this.number = newNumber;
    }
    getNumber() {
        return this.number;
    }
}
const phone1 = new Phone1("Alice");
phone1.setNumber("0612345678");
console.log(phone1.getNumber());

// Exercice 9
class GameCharacter1 {
    public name: string;
    private health: number;
    constructor(name: string) {
        this.name = name;
        this.health = 100;
    }
    takeDamage(damage: number) {
        this.health = Math.max(0, this.health - damage);
    }
    getHealth() {
        return this.health;
    }
}
const gc1 = new GameCharacter1("Hero");
gc1.takeDamage(30);
console.log(gc1.getHealth());

// Exercice 10
class BankAccount2 {
    public owner: string;
    private balance: number;
    constructor(owner: string) {
        this.owner = owner;
        this.balance = 0;
    }
    deposit(amount: number) {
        this.balance += amount;
    }
    withdraw(amount: number) {
        if (amount <= this.balance) {
            this.balance -= amount;
        }
    }
    getBalance() {
        return this.balance;
    }
}
const ba2 = new BankAccount2("Jean");
ba2.deposit(100);
ba2.withdraw(30);
console.log(ba2.getBalance());