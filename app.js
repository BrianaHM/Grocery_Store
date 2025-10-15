alert ("Welcome to Smart shopper. Please enter your grocery items in the next step.");
console.log("Here is your grocery list.");
var GroceryList = []
do {
    var item = prompt ("Please enter your grocery item. If you wish to exit session select n.");
     if (item!= "n"){
         GroceryList.push(item);
         console.log(item);
         alert ("So far you have added " + GroceryList+ " to your shopping list.")
         
         var decision = prompt ("Would you like to continue? Enter y for Yes and n for No. Enter an alternate charecter if you wish to end session.")
    } 
} while (decision == "y" || item != "n")

if (decision == "n"){
alert ("Your final grocery list is " + GroceryList)

    
}
else if ( item == "n") {
    alert ("Session Terminated.");
}
