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


//Javascript Arrays 
const language = ['HTML','CSS','PHP','JavaScript',true,50];
language [4] = 'TaliwindCss';
language [7] = 'Next Js';
language.pop ();
// add last item
language.push ('PHP');
//delete first item
language.shift ();


language.splice(2,1,'new',"new1");
const language2 =new Array('HTML','CSS','PHP','JavaScript',true,50);
console.log(language);
console.log(language.toString());
console.log(language.length);
  console.log(language.at(7));
  console.log(language.join ("**"));
  console.log(language[language.length-1]);
  // delete or remove last item

  const x = [1, 2, 3, 4, 5, 6];
const y = [1, 2, 3, 4, 5, 6];
const p = [10, 15, 20];

const z = x.concat(y, p);
console.log(z);

// array vitore array
const a = [[1, 2, 3, 4], [1, 4, 5, 6]];
console.log(a);
console.log(a.flat());

// Javascript Math 
 let num =30.4899

 console.log(Math.round(num));

 console.log(Math.ceil(num));
console.log(Math.floor(num));

//Square Vallue 
let num2 =2;
console.log(Math.pow(4,2));
//root Valute
console.log(Math.sqrt(64));

let digit =30;
console.log(digit);

// Javascripts Strings 

const fullName = 'Ariful Islam';

const country = "Bangladesh";
 const sen = "I 'm from Bangladesh";
 const sen2 = 'I \'m from Bangladesh';

 const quatation = ' arif Says "Off Day" ';
 const quatation2 = "arif Says \"Off Day\" ";
 const quatation3 = "arif Says \n \"Off Day\" ";




 let info = "ali " + "BD";

 console.log(info);

 
 console.log(sen2);
console.log(quatation2);


 let backtick =`ma name ${fullName} I am from ${country} ${4*4}`;

 console.log(backtick);

const site ="site name";
console.log(site.slice(4,7));
console.log(site.substring(3,9));


const url = "https://daudbd.com/new20%blog";
console.log(url.replace("20%", "-"));
// Javascript Math 
