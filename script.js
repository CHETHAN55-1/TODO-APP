console.log("chethan")
const add = () =>{
    const taskinput = document.getElementById("taskinput")
    const task=taskinput.value;
    taskinput.value = ""
    if(!task == ""){
        display(task)
    }
    

    console.log(task)
}

var Counter = 1;
    const display = (task) =>{
        const taskCount = document.getElementById("taskContainer");

       // console.log(counter++);

        let taskId = `task${Counter}`
        console.log(taskId)
   //Creating elements

    let taskbody = document.createElement('div')
    let taskName = document.createElement('p')
    let deleteIcon = document.createElement('i')

    taskbody.id = taskId;
//assigning the task
    taskName.textContent = task

    //Adding classnames
    taskbody.classList = " bg-yellow-500 w-full  f-14 flex justify-between items-center px-2"
    deleteIcon.classList = "ri-delete-bin-line text-red-700"
    
    //adding event listeners
    deleteIcon.addEventListener("click", () => {
        console.log("deleted");
        deletetask(taskId)
    })

    taskName.addEventListener("click", () => {
        console.log(taskId+ "is being done ");
        taskdone(taskId);

    })
    
    taskbody.appendChild(taskName)
    taskbody.appendChild(deleteIcon)
    taskCount.appendChild(taskbody)
    

    Counter++;
    }

    const deletetask = (taskId) =>{
        document.getElementById(taskId).remove();
    }
    const taskdone=(taskId=>{
      const task =  document.getElementById(taskId);
      const task_ptag = task.querySelector('p')

      task_ptag.classList = ("text-green-500")
      task_ptag.classList.toggle("line-through")

    })
    


// display("hi")










