let shoppingList = [];

function addItem(item) {
    if (!shoppingList.includes(item)) {
        shoppingList.push(item);
    } else {
        console.log(`${item} is already in the list!`);
    }
}

function removeLastItem() {
    shoppingList.pop();
}

function displayList() {
    console.log("Shopping List: "+ `${shoppingList}`);
}

function filterItems(searchTerm) {
    return shoppingList.filter(item => 
        item.toLowerCase().includes(searchTerm.toLowerCase())
    );
}

function updateList() {
    let ul = document.getElementById("shoppingListUl");
    ul.innerHTML = "";
    for (let i = 0; i < shoppingList.length; i++) {
        let li = document.createElement("li");
        li.innerText = shoppingList[i];
        ul.appendChild(li);
    }
}

document.getElementById("addBtn").addEventListener("click", function() {
    let input = document.getElementById("itemInput");
    addItem(input.value);
    input.value = "";
    updateList();
});

document.getElementById("removeBtn").addEventListener("click", function() {
    removeLastItem();
    updateList();
});
