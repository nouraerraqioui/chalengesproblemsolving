var prompt = require('prompt-sync')();
let tab= [];
n =parseInt( prompt("entrer le nombre des element  : "))
   for(i=0; i<n; i++)
{
d = parseInt(prompt("entrer element  "+ (i+1) + "  :  "))
    tab.push(d)
    
    }
    tabreversed = tab.toReversed()
    tab = tab.concat(tabreversed)
    console.log(tab)