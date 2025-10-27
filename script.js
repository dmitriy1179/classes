const root = document.getElementById("root");
root.style.paddingTop = "30px"

class Circle {
  constructor(radius) {
    this.radius = radius;
  }

  get diameter() {
    return this.radius * 2;
  }

  set diameter(d) {
    this.radius = d / 2;
  }

  get area() {
    return Math.PI * this.radius ** 2;
  }

  set area(a) {
    this.radius = Math.sqrt(a / Math.PI);
  }

  get perimeter() {
    return 2 * Math.PI * this.radius;
  }

  set perimeter(p) {
    this.radius = p / (2 * Math.PI);
  }

  static isCircle(circle) {
    return circle instanceof Circle;
  }
}

const circle = new Circle(10);
console.log("circle", circle);
console.log("get diameter", circle.diameter);
circle.diameter = 40;
console.log("set diameter", circle.diameter);
console.log("get radius", circle.radius);
console.log("Circle.isCircle(circle)", Circle.isCircle(circle));


class Marker {
  constructor(colour, ink) {
    this.colour = colour;
    this.ink = ink;
  }

  output(term) {
    this.ink = Math.min(this.ink, 100);
    const text = term.split("");
    let result = "";

    for (let char of text) {
      if (this.ink > 0 && char !== " ") {
        result += char;
        this.ink -= 0.5;
      } else if (char === " ") {
        result += char;
      }
    }

    const div = document.createElement("div");
    div.style.textAlign = "center";
    div.style.color = this.colour;
    div.innerText = result;
    root.appendChild(div);
  }
}

const marker = new Marker("red", 15);
marker.output("created new marker");

class RefillableMarker extends Marker {
  constructor(colour, ink) {
    super(colour, ink);
  }

  refill(amount) {
    this.ink = Math.min(this.ink + amount, 100);
    return this;
  }
}

const refillMarker = new RefillableMarker("green", 7);
refillMarker.output("created new refillable marker");
refillMarker.refill(50);
refillMarker.output("marker after refueling");

class Employee {
  constructor(name, position) {
    this.name = name;
    this.position = position;
  }
}

class EmpTable {
  constructor(arr) {
    this.arr = arr;
  }

  getHtml() {
    const properties = Object.keys(this.arr[0]);
    const table = document.createElement("table");
    table.style.margin = "20px auto";
    table.border = "1";
    table.style.borderCollapse = "collapse";
    const thead = document.createElement("thead");
    const tbody = document.createElement("tbody");
    let tr, th, td;
    tr = document.createElement("tr");
    tr.style.textAlign = "center";
    for (let i of properties) {
      th = document.createElement("th");
      th.style.padding = "5px 7px";
      th.innerText = `${i}`.toUpperCase();
      tr.appendChild(th);
    }
    thead.appendChild(tr)
    table.appendChild(thead);
    for (let i of this.arr) {
      tr = document.createElement("tr");
      for (let key in i) {
        td = document.createElement("td");
        td.style.padding = "5px 7px";
        td.innerText = `${i[key]}`;
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    }
    table.appendChild(tbody);
    root.appendChild(table);
  }
}

// class EmpTable {
//   constructor(arr) {
//     this.arr = arr;
//   }

//   getHtml() {
//     this.properties = Object.keys(this.arr[0]);
//     this.table = document.createElement("table");
//     this.table.style.margin = "20px auto";
//     this.table.border = "1";
//     this.table.style.borderCollapse = "collapse";
//     this.thead = document.createElement("thead");
//     this.tbody = document.createElement("tbody");
//     this.tr = document.createElement("tr");
//     this.tr.style.textAlign = "center";

//     for (let i of this.properties) {
//       this.th = document.createElement("th");
//       this.th.style.padding = "2px 5px";
//       this.th.innerText = `${i}`;
//       this.tr.appendChild(this.th);
//     }

//     this.thead.appendChild(this.tr)
//     this.table.appendChild(this.thead);

//     for (let i of this.arr) {
//       this.tr = document.createElement("tr");

//       for (let key in i) {
//         this.td = document.createElement("td");
//         this.td.style.padding = "2px 5px";
//         this.td.innerText = `${i[key]}`;
//         this.tr.appendChild(this.td);
//       }

//       this.tbody.appendChild(this.tr);
//     }
    
//     this.table.appendChild(this.tbody);
//     root.appendChild(this.table);
//   }
// }

const employees = [
  new Employee("Peter", "director"),
  new Employee("Kat", "teller"),
  new Employee("Bob", "security ")
];
console.log("employees", employees)

const employeesToTable = new EmpTable(employees);
employeesToTable.getHtml()
