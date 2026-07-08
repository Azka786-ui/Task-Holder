

let todo=document.querySelector("#todo");
let progress=document.querySelector("#progress");
let done=document.querySelector("#Done");
let draggedElement=null;


let tasks=document.querySelectorAll(".task");

tasks.forEach(task =>{
    task.addEventListener("drag",(e)=>{
       console.log("dragging",e);
        dragElement=task;
    })
})

function addDragEventOnColumn(column){
    column.addEventListener("dragenter",(e)=>{
        e.preventDefault();
        column.classList.add("hover-over");
    })
    column.addEventListener("dragleave",(e)=>{
          e.preventDefault();
        column.classList.remove("hover-over");
    })
 
     column.addEventListener("dragover",(e)=>{
        e.preventDefault();
        console.log("dropped",dragElement,column);

        column.appendChild(dragElement);
        column.classList.remove("hover-over");

     })
     
}
   addDragEventOnColumn(todo);
   addDragEventOnColumn(progress);
   addDragEventOnColumn(done);


let togglebtn=document.querySelector("#toggle-btn");
let bgcolor=document.querySelector(".bg");
let modal=document.querySelector(".modal");
let addbtn=document.querySelector("#add-new-task");

   togglebtn.addEventListener("click",()=>{
       modal.classList.toggle("active") 
})

bgcolor.addEventListener("click",()=>{
       modal.classList.remove("active"); 
})

 addbtn.addEventListener("click",()=>{

let tasktitle=document.querySelector( "#task-title").value
let taskarea=document.querySelector("#task-area").value

let div= document.createElement("div");
   div.classList.add("task");
   div.setAttribute("draggable","true")

   div.innerHTML=`<h2>${ tasktitle}</h2>
                  <p>${taskarea}</p>
                   <button>Delete</button>`
    
    todo.appendChild(div)

    div.addEventListener("drag",()=>{
            
        dragElement=div;
    })
      modal.classList.remove("active")
 })

 function updateCounts() {
    const todoCount = document.querySelectorAll("#todo .task").length;
    const progressCount = document.querySelectorAll("#progress .task").length;
    const doneCount = document.querySelectorAll("#Done .task").length;

    document.querySelector("#todo .right").innerText = todoCount;
    document.querySelector("#progress .right").innerText = progressCount;
    document.querySelector("#Done .right").innerText = doneCount;
}

function addDragEventOnTask(task) {
    task.addEventListener("dragstart", () => {
       dragElement = task;
    });
}

function addDragEventOnColumn(column) {
    column.addEventListener("dragover", (e) => {
        e.preventDefault();
    });

    column.addEventListener("drop", () => {
        column.appendChild(dragElement);
        updateCounts(); 
    });
}

document.querySelectorAll(".task").forEach(addDragEventOnTask);
document.querySelectorAll(".task-column").forEach(addDragEventOnColumn);

updateCounts();

 document.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON" && e.target.innerText === "Delete") {
        e.target.parentElement.remove();
        updateCounts();
    }
});