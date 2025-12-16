window.onload = () => {
   document.querySelector('#btn').addEventListener("click",() => { 
   document.querySelector('#excuse').innerHTML = generateExcuse();
   });
   document.querySelector('#excuse').innerHTML = generateExcuse();
   console.log("Hola Mundo desde la Consola");

};

let generateExcuse = () => {

   let pronoun = ['The dog', 'My grandma', 'The mailman', 'My bird'];
   let subject = ['ate', 'peed', 'crushed', 'broke'];
   let action = ['my homework', 'my phone', 'the car'];
   let possetion = ['before the class', 'when I was sleeping', 'while I was exercising', 'during my lunch', 'while I was praying'];

   let proIndx = Math.floor(Math.random() * pronoun.length);
   let subIndx = Math.floor(Math.random() * subject.length);
   let actIndx = Math.floor(Math.random() * action.length);
   let possetionIndx = Math.floor(Math.random() * possetion.length);

   return pronoun[proIndx] + ' ' + subject[subIndx] + ' ' + action[actIndx] + ' ' + possetion[possetionIndx];
};
   


