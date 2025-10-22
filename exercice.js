// ==========================================
// CHAPITRE 1 – CLASSE ET INSTANCE
// ==========================================
// Exercice 1
var Person1 = /** @class */ (function () {
    function Person1() {
        this.firstName = "";
        this.lastName = "";
    }
    Person1.prototype.sayHello = function () {
        console.log("Bonjour, je suis ".concat(this.firstName, " ").concat(this.lastName));
    };
    return Person1;
}());
var p1 = new Person1();
p1.firstName = "Jean";
p1.lastName = "Dupont";
p1.sayHello();
// Exercice 2
var Person2 = /** @class */ (function () {
    function Person2() {
        this.firstName = "";
        this.lastName = "";
        this.age = 0;
    }
    Person2.prototype.showInfo = function () {
        console.log("".concat(this.firstName, " ").concat(this.lastName, ", ").concat(this.age, " ans"));
    };
    return Person2;
}());
var p2 = new Person2();
p2.firstName = "Marie";
p2.lastName = "Martin";
p2.age = 25;
p2.showInfo();
// Exercice 3
var Animal = /** @class */ (function () {
    function Animal() {
        this.species = "";
    }
    Animal.prototype.makeSound = function () {
        console.log(this.species === "chien" ? "Woof!" : "Miaou!");
    };
    return Animal;
}());
var a1 = new Animal();
a1.species = "chien";
a1.makeSound();
// Exercice 4
var Book1 = /** @class */ (function () {
    function Book1() {
        this.title = "";
        this.author = "";
    }
    return Book1;
}());
var b1 = new Book1();
b1.title = "1984";
b1.author = "George Orwell";
var b2 = new Book1();
b2.title = "Le Petit Prince";
b2.author = "Antoine de Saint-Exupéry";
console.log(b1, b2);
// Exercice 5
var Rectangle = /** @class */ (function () {
    function Rectangle() {
        this.width = 0;
        this.height = 0;
    }
    Rectangle.prototype.getArea = function () {
        console.log("Aire: ".concat(this.width * this.height));
    };
    return Rectangle;
}());
var r1 = new Rectangle();
r1.width = 10;
r1.height = 5;
r1.getArea();
// Exercice 6
var Student1 = /** @class */ (function () {
    function Student1() {
        this.name = "";
        this.grade = 0;
    }
    Student1.prototype.displayStudent = function () {
        console.log("\u00C9l\u00E8ve: ".concat(this.name, ", Note: ").concat(this.grade));
    };
    return Student1;
}());
var s1 = new Student1();
s1.name = "Alice";
s1.grade = 15;
s1.displayStudent();
// Exercice 7
var Movie1 = /** @class */ (function () {
    function Movie1() {
        this.title = "";
        this.year = 0;
    }
    Movie1.prototype.getInfo = function () {
        console.log("Film: ".concat(this.title, " (").concat(this.year, ")"));
    };
    return Movie1;
}());
var m1 = new Movie1();
m1.title = "Inception";
m1.year = 2010;
m1.getInfo();
// Exercice 8
var Product1 = /** @class */ (function () {
    function Product1() {
        this.name = "";
        this.price = 0;
    }
    return Product1;
}());
var prod1 = new Product1();
prod1.name = "Laptop";
prod1.price = 999;
var prod2 = new Product1();
prod2.name = "Souris";
prod2.price = 25;
console.log("".concat(prod1.name, ": ").concat(prod1.price, "\u20AC"));
console.log("".concat(prod2.name, ": ").concat(prod2.price, "\u20AC"));
// Exercice 9
var City1 = /** @class */ (function () {
    function City1() {
        this.name = "";
        this.population = 0;
    }
    City1.prototype.describe = function () {
        console.log("".concat(this.name, " a ").concat(this.population, " habitants."));
    };
    return City1;
}());
var c1 = new City1();
c1.name = "Paris";
c1.population = 2161000;
c1.describe();
// Exercice 10
var Computer1 = /** @class */ (function () {
    function Computer1() {
        this.brand = "";
        this.ram = 0;
    }
    return Computer1;
}());
var comp1 = new Computer1();
comp1.brand = "Dell";
comp1.ram = 16;
console.log("Ordinateur: ".concat(comp1.brand, ", RAM: ").concat(comp1.ram, "GB"));
// ==========================================
// CHAPITRE 2 – CONSTRUCTOR
// ==========================================
// Exercice 1
var Person3 = /** @class */ (function () {
    function Person3(firstName, lastName) {
        this.firstName = firstName;
        this.lastName = lastName;
    }
    Person3.prototype.sayHello = function () {
        console.log("Bonjour, je suis ".concat(this.firstName, " ").concat(this.lastName));
    };
    return Person3;
}());
var p3 = new Person3("Jean", "Dupont");
p3.sayHello();
// Exercice 2
var Car1 = /** @class */ (function () {
    function Car1(brand, year) {
        this.brand = brand;
        this.year = year;
    }
    Car1.prototype.showInfo = function () {
        console.log("Voiture: ".concat(this.brand, " (").concat(this.year, ")"));
    };
    return Car1;
}());
var car1 = new Car1("Toyota", 2022);
car1.showInfo();
// Exercice 3
var Dog1 = /** @class */ (function () {
    function Dog1(name, breed) {
        this.name = name;
        this.breed = breed;
    }
    Dog1.prototype.bark = function () {
        console.log("".concat(this.name, " dit: Wouaf!"));
    };
    return Dog1;
}());
var d1 = new Dog1("Rex", "Labrador");
d1.bark();
// Exercice 4
var Circle1 = /** @class */ (function () {
    function Circle1(radius) {
        this.radius = radius;
    }
    Circle1.prototype.getPerimeter = function () {
        console.log("P\u00E9rim\u00E8tre: ".concat(2 * Math.PI * this.radius));
    };
    return Circle1;
}());
var circle1 = new Circle1(5);
circle1.getPerimeter();
// Exercice 5
var User1 = /** @class */ (function () {
    function User1(username, email) {
        this.username = username;
        this.email = email;
    }
    return User1;
}());
var u1 = new User1("john_doe", "john@example.com");
console.log(u1);
// Exercice 6
var Course1 = /** @class */ (function () {
    function Course1(title, duration) {
        this.title = title;
        this.duration = duration;
    }
    Course1.prototype.describeCourse = function () {
        console.log("Cours: ".concat(this.title, ", Dur\u00E9e: ").concat(this.duration, "h"));
    };
    return Course1;
}());
var course1 = new Course1("TypeScript", 40);
course1.describeCourse();
// Exercice 7
var Laptop1 = /** @class */ (function () {
    function Laptop1(brand, processor, price) {
        this.brand = brand;
        this.processor = processor;
        this.price = price;
    }
    return Laptop1;
}());
var lap1 = new Laptop1("Apple", "M2", 1500);
console.log(lap1);
// Exercice 8
var Book2 = /** @class */ (function () {
    function Book2(title, author, pages) {
        this.title = title;
        this.author = author;
        this.pages = pages;
    }
    Book2.prototype.summary = function () {
        console.log("\"".concat(this.title, "\" par ").concat(this.author, ", ").concat(this.pages, " pages"));
    };
    return Book2;
}());
var book2 = new Book2("1984", "George Orwell", 328);
book2.summary();
// Exercice 9
var Employee1 = /** @class */ (function () {
    function Employee1(name, position, salary) {
        this.name = name;
        this.position = position;
        this.salary = salary;
    }
    Employee1.prototype.introduce = function () {
        console.log("Je suis ".concat(this.name, ", ").concat(this.position));
    };
    return Employee1;
}());
var e1 = new Employee1("Marie", "Développeuse", 45000);
e1.introduce();
// Exercice 10
var Plane1 = /** @class */ (function () {
    function Plane1(model, capacity) {
        this.model = model;
        this.capacity = capacity;
    }
    Plane1.prototype.fly = function () {
        console.log("L'avion ".concat(this.model, " d\u00E9colle avec ").concat(this.capacity, " passagers!"));
    };
    return Plane1;
}());
var plane1 = new Plane1("Boeing 737", 180);
plane1.fly();
// ==========================================
// CHAPITRE 3 – PUBLIC ET PRIVATE
// ==========================================
// Exercice 1
var BankAccount1 = /** @class */ (function () {
    function BankAccount1(initialBalance) {
        this.balance = initialBalance;
    }
    BankAccount1.prototype.showBalance = function () {
        console.log("Solde: ".concat(this.balance, "\u20AC"));
    };
    return BankAccount1;
}());
var ba1 = new BankAccount1(1000);
ba1.showBalance();
// Exercice 2
var SafeBox1 = /** @class */ (function () {
    function SafeBox1(code) {
        this.secretCode = code;
    }
    SafeBox1.prototype.open = function (code) {
        console.log(code === this.secretCode ? "Coffre ouvert!" : "Code incorrect!");
    };
    return SafeBox1;
}());
var sb1 = new SafeBox1("1234");
sb1.open("1234");
sb1.open("0000");
// Exercice 3
var Email1 = /** @class */ (function () {
    function Email1(content) {
        this.content = content;
    }
    Email1.prototype.read = function () {
        console.log("Email: ".concat(this.content));
    };
    return Email1;
}());
var em1 = new Email1("Bonjour, comment allez-vous?");
em1.read();
// Exercice 4
var Thermostat1 = /** @class */ (function () {
    function Thermostat1(temperature) {
        this.temperature = temperature;
    }
    Thermostat1.prototype.showTemperature = function () {
        console.log("Temp\u00E9rature: ".concat(this.temperature, "\u00B0C"));
    };
    return Thermostat1;
}());
var th1 = new Thermostat1(22);
th1.showTemperature();
// Exercice 5
var Door1 = /** @class */ (function () {
    function Door1() {
        this.isLocked = true;
    }
    Door1.prototype.unlock = function () {
        this.isLocked = false;
        console.log("Porte déverrouillée");
    };
    Door1.prototype.lock = function () {
        this.isLocked = true;
        console.log("Porte verrouillée");
    };
    return Door1;
}());
var door1 = new Door1();
door1.unlock();
door1.lock();
// Exercice 6
var Score1 = /** @class */ (function () {
    function Score1() {
        this.points = 0;
    }
    Score1.prototype.addPoints = function (value) {
        this.points += value;
    };
    Score1.prototype.showScore = function () {
        console.log("Score: ".concat(this.points));
    };
    return Score1;
}());
var sc1 = new Score1();
sc1.addPoints(10);
sc1.addPoints(5);
sc1.showScore();
// Exercice 7
var Light1 = /** @class */ (function () {
    function Light1() {
        this.isOn = false;
    }
    Light1.prototype.turnOn = function () {
        this.isOn = true;
        console.log("Lumière allumée");
    };
    Light1.prototype.turnOff = function () {
        this.isOn = false;
        console.log("Lumière éteinte");
    };
    return Light1;
}());
var light1 = new Light1();
light1.turnOn();
light1.turnOff();
// Exercice 8
var Car2 = /** @class */ (function () {
    function Car2() {
        this.speed = 0;
    }
    Car2.prototype.showSpeed = function () {
        console.log("Vitesse: ".concat(this.speed, " km/h"));
    };
    return Car2;
}());
var car2 = new Car2();
car2.showSpeed();
// Exercice 9
var Password1 = /** @class */ (function () {
    function Password1(password) {
        this.value = password;
    }
    Password1.prototype.check = function (password) {
        return password === this.value;
    };
    return Password1;
}());
var pw1 = new Password1("secret123");
console.log(pw1.check("secret123"));
console.log(pw1.check("wrong"));
// Exercice 10
var Wallet1 = /** @class */ (function () {
    function Wallet1() {
        this.money = 0;
    }
    Wallet1.prototype.addMoney = function (amount) {
        this.money += amount;
    };
    Wallet1.prototype.showMoney = function () {
        console.log("Argent: ".concat(this.money, "\u20AC"));
    };
    return Wallet1;
}());
var w1 = new Wallet1();
w1.addMoney(50);
w1.addMoney(20);
w1.showMoney();
// ==========================================
// CHAPITRE 4 – CONSTRUCTOR, PUBLIC, PRIVATE, SETTER & GETTER
// ==========================================
// Exercice 1
var User2 = /** @class */ (function () {
    function User2(username, password) {
        this.username = username;
        this.password = password;
    }
    User2.prototype.checkPassword = function (pass) {
        return pass === this.password;
    };
    return User2;
}());
var u2 = new User2("john", "secret123");
console.log(u2.checkPassword("secret123"));
// Exercice 2
var Car3 = /** @class */ (function () {
    function Car3(brand) {
        this.brand = brand;
        this.speed = 0;
    }
    Car3.prototype.setSpeed = function (newSpeed) {
        this.speed = newSpeed;
    };
    Car3.prototype.getSpeed = function () {
        return this.speed;
    };
    return Car3;
}());
var c3 = new Car3("Toyota");
c3.setSpeed(100);
console.log(c3.getSpeed());
// Exercice 3
var Student2 = /** @class */ (function () {
    function Student2(name) {
        this.name = name;
        this.average = 0;
    }
    Student2.prototype.setAverage = function (value) {
        this.average = value;
    };
    Student2.prototype.getAverage = function () {
        return this.average;
    };
    return Student2;
}());
var s2 = new Student2("Alice");
s2.setAverage(15);
console.log(s2.getAverage());
// Exercice 4
var Account1 = /** @class */ (function () {
    function Account1() {
        this.balance = 0;
    }
    Account1.prototype.deposit = function (amount) {
        this.balance += amount;
    };
    Account1.prototype.getBalance = function () {
        return this.balance;
    };
    return Account1;
}());
var acc1 = new Account1();
acc1.deposit(100);
console.log(acc1.getBalance());
// Exercice 5
var Book3 = /** @class */ (function () {
    function Book3(title, price) {
        this.title = title;
        this.price = price;
    }
    Book3.prototype.setPrice = function (newPrice) {
        this.price = newPrice;
    };
    Book3.prototype.getPrice = function () {
        return this.price;
    };
    return Book3;
}());
var b3 = new Book3("1984", 15);
b3.setPrice(20);
console.log(b3.getPrice());
// Exercice 6
var Laptop2 = /** @class */ (function () {
    function Laptop2(brand) {
        this.brand = brand;
        this.batteryLevel = 100;
    }
    Laptop2.prototype.increaseBattery = function (amount) {
        this.batteryLevel = Math.min(100, this.batteryLevel + amount);
    };
    Laptop2.prototype.decreaseBattery = function (amount) {
        this.batteryLevel = Math.max(0, this.batteryLevel - amount);
    };
    Laptop2.prototype.getBatteryLevel = function () {
        return this.batteryLevel;
    };
    return Laptop2;
}());
var l2 = new Laptop2("Dell");
l2.decreaseBattery(20);
l2.increaseBattery(10);
console.log(l2.getBatteryLevel());
// Exercice 7
var Person4 = /** @class */ (function () {
    function Person4(name, age) {
        this.name = name;
        this.age = age;
    }
    Person4.prototype.setAge = function (newAge) {
        this.age = newAge;
    };
    Person4.prototype.getAge = function () {
        return this.age;
    };
    return Person4;
}());
var p4 = new Person4("Jean", 30);
p4.setAge(31);
console.log(p4.getAge());
// Exercice 8
var Phone1 = /** @class */ (function () {
    function Phone1(owner) {
        this.owner = owner;
        this.number = "";
    }
    Phone1.prototype.setNumber = function (newNumber) {
        this.number = newNumber;
    };
    Phone1.prototype.getNumber = function () {
        return this.number;
    };
    return Phone1;
}());
var phone1 = new Phone1("Alice");
phone1.setNumber("0612345678");
console.log(phone1.getNumber());
// Exercice 9
var GameCharacter1 = /** @class */ (function () {
    function GameCharacter1(name) {
        this.name = name;
        this.health = 100;
    }
    GameCharacter1.prototype.takeDamage = function (damage) {
        this.health = Math.max(0, this.health - damage);
    };
    GameCharacter1.prototype.getHealth = function () {
        return this.health;
    };
    return GameCharacter1;
}());
var gc1 = new GameCharacter1("Hero");
gc1.takeDamage(30);
console.log(gc1.getHealth());
// Exercice 10
var BankAccount2 = /** @class */ (function () {
    function BankAccount2(owner) {
        this.owner = owner;
        this.balance = 0;
    }
    BankAccount2.prototype.deposit = function (amount) {
        this.balance += amount;
    };
    BankAccount2.prototype.withdraw = function (amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
        }
    };
    BankAccount2.prototype.getBalance = function () {
        return this.balance;
    };
    return BankAccount2;
}());
var ba2 = new BankAccount2("Jean");
ba2.deposit(100);
ba2.withdraw(30);
console.log(ba2.getBalance());
