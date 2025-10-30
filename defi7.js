var prompt = require('prompt-sync')();

let mot = prompt("entrer un chaine  : ")
n= mot.length-1
for(i=0; i<mot.length; i++){
    {
      if( mot[n]!=mot[i])
      {
      condi = false;
      }
      else{
       condi = true
      } 
      n--;
    }

   }
   console.log(condi)