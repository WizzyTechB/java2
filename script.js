const addButton = document.getElementById('add-task');
const itemList = document.getElementById('list-item');

addButton.addEventListener('click', () => {
    const inputValue = document.getElementById('item-value');
    let input = inputValue.value;

    if (input === '') {
        alert('Please enter an item.');
        return;
    }

    const listItem = document.createElement('li');
    listItem.textContent = input;

    const deletebtn = document.createElement('button');
    deletebtn.textContent = "remove";

    listItem.appendChild(deletebtn);

    deletebtn.addEventListener('click', () => {
        listItem.remove();
    })

    itemList.appendChild(listItem);

    inputValue.value = "";
})