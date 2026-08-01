"use strict";

// 1
const customer = {
  personName: "Person",
  personSurname: "Surname",
  email: "initialcommit@gmail.com",
  password: "secretinformation",
  phonenumber: "0976760653",
  address: "street 16 14",

  showAddress() {
    console.log(`${this.personName} lives at ${this.address}`);
  },

  newPhone(newNumber) {
    this.phonenumber = newNumber;
  },
};

customer.showAddress();
customer.newPhone("13241");

customer.isMale = true;

const customer2 = customer;
const customer3 = { ...customer };
const customer4 = Object.assign({}, customer);

delete customer.address;

//2
const cat = {
  name: "Murka",
  color: "black",
  isMale: false,
  isFurnitureDemage: true,
};

for (let key in cat) {
  const val = cat[key];
  if (typeof val === "boolean") {
    console.log(key, val ? "Yes" : "No");
  } else console.log(key, val);
}
