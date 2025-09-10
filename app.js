/// Javascript Object 
const newSymb = Symbol ('key');
const mobileModel = {
  brand: 'sumsung',
  model: 's34 ultra',
  Proceesor: 'Snapdragor 650',
  camera: ['120MP','12Mp','30MP'],
  'selfi Camera Mp': 12,
  [newSymb] : 'Key1',
};

console.log(mobileModel);                 // পুরো object দেখাবে
console.log(mobileModel.brand);           // শুধু brand দেখাবে
console.log(mobileModel.camera[0]);       // শুধু "120MP" দেখাবে
console.log(mobileModel['selfi Camera Mp']); // selfi Camera Mp দেখাবে
console.log(mobileModel[newSymb]); // selfi Camera Mp দেখাবে


// 

// prototype example
function Animal(name){ this.name = name; }
Animal.prototype.speak = function(){ console.log(this.name + ' makes a noise.'); }

const dog = new Animal('Buddy');
dog.speak(); // "Buddy makes a noise."
  