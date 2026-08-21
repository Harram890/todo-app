let aary = [];

const inputfield = document.getElementById("inputfield");
const addbtn = document.getElementById("addbtn");
const todolist = document.getElementById("todolist")

function todo (){
    
let task = inputfield.value.trim();
    if(task === ""){
        alert("please enter a task");
         return;
    }
       aary.push(task);
        inputfield.value = "";
        console.log(aary);
        rander();
};
function rander(){
    todolist.innerText = '';
    aary.forEach((todoadd, index) =>{
        const todoItems = document.createElement('div');
        todoItems.className = "todo-item";
        todoItems.innerHTML = `
        <span>${todoadd}</span>
        <button class = "editbtn">Edit</button>
        <button class = "deletebtn">delete</button>
        `;
        
        const deletebtn = todoItems.querySelector(".deletebtn");
        deletebtn.addEventListener("click", function (){
            aary.splice(index,1)
            rander ();
        });

        const editBtn = todoItems.querySelector(".editbtn");
        editBtn.addEventListener("click",function () {
            todoItems.innerHTML=`
            <input type= "text" value ="${todoadd}" class="input">
            <button class="savebtn" >Save</button>
            `;
            const editInput = todoItems.querySelector(".input");
            const savebtn = todoItems.querySelector(".savebtn");
            

            savebtn.addEventListener("click" ,function (){
              let updatedtask = editInput.value.trim();
              if (updatedtask === ""){
                 alert("please enter any task....");
                 return;
              }

              aary[index]= updatedtask;
              rander()
            })

        })
        todolist.append(todoItems);


    })
}
addbtn.addEventListener("click" , todo);
 