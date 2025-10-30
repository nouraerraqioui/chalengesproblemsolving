var prompt = require('prompt-sync')();
let tab = [];
function tableau(){
n = prompt("entrer le nombre des element  : ")
   for(i=0; i<n; i++)
{
d = prompt("entrer element  "+ (i+1) + "  :  ")
    tab.push(d)
}
}
   function doublant(){
   for(m=0; m<n ; m++){
    element = tab[m]
  for(j=m+1 ; j<n ; j++)
  {
   if( element === tab[j])
    {
     delete tab[j]
    }}}
    console.log(tab)
}
     tableau()
     doublant()