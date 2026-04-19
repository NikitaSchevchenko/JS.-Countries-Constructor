'use strict'

function Country(title,capital,population,area){
    this.title = title;
    this.capital = capital;
    this.population = population;
    this.area = area;
 
    this.showCountry = function() {
        return `${this.title} capital is:${this.capital}, population:${this.population} people, area:${this.area} square km.`;
    }
}

function showProperties(obj) {
    for(let property in obj) {
        if(typeof obj[property] !== "function") {
            console.log(`${property}:${obj[property]}`);
        }
    }
}

const ukraine = new Country("Ukraine","Kiyv",30000000,600000);
const nigeria = new Country("Niger","Niamey",26342784,1267000);
console.log(ukraine.showCountry());
showProperties(ukraine);
console.log(nigeria.showCountry());