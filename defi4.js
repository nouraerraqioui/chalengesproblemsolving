var prompt = require('prompt-sync')();
let tab= [];
let somme = 0;

n =parseInt( prompt("entrer le nombre des element  : "))
   for(i=0; i<n; i++)
{
d = parseInt( prompt("entrer element  "+ (i+1) + "  :  "))
    tab.push(d)
    
   if (tab[i]>0){
        somme+=tab[i]
    }
    else {break;}
}

console.log(somme)

