// select dom elements

const input = document.getElementById('todo-input');
const btn = document.getElementById("add-btn");
const list = document.getElementById('todo-list');


const saved = localStorage.getItem('todos');
const todos = saved ? JSON.parse(saved) : [];


function saveTodos() {
    //save current  todos array to localstorage
    localStorage.setItem('todos', JSON.stringify(todos));

}

//create a dom node for todo object and append it to the list
function createTodoNode(todo, index) {
    const li = document.createElement('li');

    //checkbox to toggle completion
    const checkbox = document.createElement('input');
    checkbox.type = "checkbox";
    checkbox.checked = !!todo.completed;

    checkbox.addEventListener("change", () => {
        todo.completed = checkbox.checked;

 textSpan.style.textDecoration = todo.completed?"line-through":"";

        saveTodos();
    })

    //text of the todo
    const textSpan = document.createElement("span");
    textSpan.textContent = todo.text;
    textSpan.style.margin = "0 8px";

    if (todo.completed) {
        textSpan.style.textDecoration = "line-through";
    }

        //double-Click eventlister to edit todo
        textSpan.addEventListener("dblclick", ()=>{
            const newText = prompt("Edit todo", todo.text);
            if(newText !== null){
                todo.text = newText.trim();
                textSpan.textContent = todo.text;
                saveTodos();
            }
        })

        //delete todo button

        const delBtn = document.createElement('button');
        delBtn.textContent = "Delete";
        delBtn.addEventListener('click',()=>{
            todos.splice(index,1);
            rendor();
            saveTodos();
        })

        li.appendChild(checkbox);
        li.appendChild(textSpan);
        li.appendChild(delBtn);

        return li;
    

    

}

//rend0r the whole todo list from todos array
function rendor() {
    list.innerHTML = '';

    //recreate each item
    todos.forEach((todo, index) => {
        const node = createTodoNode(todo, index);
        list.appendChild(node);
    })
}

function addTodo(){
    const text = input.value.trim();
   if(!text){
    return
   }

   //push a new todo object
   todos.push({text,completed:false});
     input.value = '';
     rendor();
     saveTodos()

}

btn.addEventListener('click',addTodo);
rendor();