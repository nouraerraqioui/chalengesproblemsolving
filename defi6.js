var prompt = require('prompt-sync')();
voyelle = ["a","e","u","i","o"]
let cmpt=0;
let mot = prompt("entrer un chaine  : ")

 for(i=0; i<mot.length; i++){
    for(j=0;j<5; j++)
    {
      if( voyelle[j]==mot[i])
      {
          cmpt++;
      }
    }
   }
 console.log(cmpt)
