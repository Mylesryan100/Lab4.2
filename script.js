
//Task 1

const { createElement } = require("react");

//const shoppingList = [];
//function addItem (item){
   // let hasItem;
    //for (let product of shoppingList){
      //  if(product==item){
       //     hasItem=true;
      //  }
  //  }
 //   if(!hasItem ){
   //     shoppingList.push(item)
  //  }
    
//}
// const addItem = (item) =>shoppingList.push(item);
// const removeItem= ()
//addItem('mouse')
//addItem('pc')
//addItem('monitor')
//addItem('keyboard')
//addItem('pc')
//console.log(shoppingList);

//function removeLastItem() {
  //  shoppingList.pop()
//}

   //  function.displayList(); (mouse, pc, monitor, keyboard) {
    //    if (shoppingList.length === 0 ) {
     //       console.log("The shopping list is empty")
      //  }   else  {
     //       console.log("shoppingList:") 
      //      shoppingList.forEach((item, index) => {
        //      console.log(`${index + 1}. ${item}`);
        //    });
      //  }
 //   }

    
    //(shoppingList.length > 0) {
        //let removedItem = shoppingList.pop();
       // console.log(`{$removedItem} was removed from shopping list.`);
    //}
//}

// Task 2

let shoppingList = [];

function addItem(item) {
    const lowerCaseItem = item.toLowerCase();

    const exists = shoppingList.some(
        existingItem => existingItem.toLowerCase() === lowerCaseItem
    );

    if (!exists)  {
      shoppingList.push(item);
        console.log(`${item} added to the shopping list.`);
        console.log("Current list:", shoppingList);
    }   else {
        console.log(`${item} is already in the shopping list`);
    }
}

function removeLastItem() {
    if (shoppingList.length > 0) {
        let removedItem = shoppingList.pop();
        console.log(`${removedItem} was removed from your shopping list.`);
        console.log("Current list:", shoppingList);
    }   else {
        console.log("the shopping list is already empty.");
    }
}

function displayList() {
    if (shoppingList.length === 0) {
      console.log("The shopping list is empty.");
    } else {
      console.log("Shopping List");
      shoppingList.forEach((item, index) => {
        console.log(`${index + 1}. ${item}`);
      });  
    }
}

function filterItems(searchTerm) {
  const lowerCaseSearch = searchTerm.toLowerCase();
  const results = shoppingList.filter(item =>
    item.toLowerCase().includes(lowerCaseSearch)
  );
console.log(`Filter results for "${searchTerm}":`, results);
return results;
}


// Task 3

const shoppingList = [];

// Select or query elements
const input = document. getElementById("Item-Input");
const addButton = document.getElementById("add-btn");
const itemsUL = document.getElementById("shopping-list");
const removeBtn = document.getElementById("remove-btn");


console.log(input);
console.log(addButton);
console.log(itemsUL);

function addAndDisplayItems() {
    // add the item to the array
    shoppingList.push(input.value);
    
    //create a new element,
    
    let li = document.createElement('li')
    //update the element with the text

    li.textContent = createElement('li');
    // append the new element to the ul
    itemsUL.appendChild(li);
    //addItem(input.value)

    console.log(shoppingList);

}

function removedLastItemAndUpdate() {
    // remove the last item in the array
    shoppingList.pop();

    //remove the last item from the ul
    itemsUL.lastElementChild.remove();

    console.log(shoppingList);

}

addButton.addEventListener('click' , addAndDisplayItems);
removeBtn.addEventListener('click', removedLastItemAndUpdate)