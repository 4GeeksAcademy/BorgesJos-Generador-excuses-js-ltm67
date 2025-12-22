window.onload = () => {
   document.querySelector('#btn').addEventListener("click",() => { 
   document.querySelector('#excuse').innerHTML = generateExcuse();
   });
   document.querySelector('#excuse').innerHTML = generateExcuse();
   console.log("Hola Mundo desde la Consola");

};

let generateExcuse = () => {

   let pron = ['The dog', 'My grandma', 'The mailman', 'My bird'];
   let subjt = ['ate', 'peed', 'crushed', 'broke'];
   let act = ['my homework', 'my phone', 'the car'];
   let posset = ['before the class', 'when I was sleeping', 'while I was exercising', 'during my lunch', 'while I was praying'];

   let proIndx = Math.floor(Math.random() * pron.length);
   let subIndx = Math.floor(Math.random() * subjt.length);
   let actIndx = Math.floor(Math.random() * act.length);
   let possetIndx = Math.floor(Math.random() * posset.length);

   return pron[proIndx] + ' ' + subjt[subIndx] + ' ' + act[actIndx] + ' ' + posset[possetIndx];
};
   


