console.log("Javscript connected!");


let array = ["junk", "crew", "tools", "error", "fuel", "noise", 
 "food", "broken panel", "water", "trash", "supplies", 
 "oxygen", "spare parts", "debris", "lab equipment"]

let fixed_station=array.slice(1,10)
console.log(fixed_station);

array.shift();
array.splice(2, 1);
array.splice(3, 1);
array.splice(4, 1);
array.push("supplies","oxygen")
array.splice(5,3)
array.splice(6,1)
console.log(array);

