function addTask(){
    let buton = document.getElementById('taskbtn');
    let sidebar = document.getElementsByClassName('sidebar')[0];
    let side = document.getElementById('actionside');
    let inpfield = document.getElementById('taskadd');
    let taskholder = document.getElementById('taskholder');
    
    taskholder.style.display = 'flex';
    buton.style.display = 'none';
    side.style.display = 'none';
    sidebar.style.maxHeight = "calc(84vh/3)";
    inpfield.style.display = 'flex';

}
function reload(){
    window.location.reload();
}

function createTask(){
    const title = document.getElementById('titleInp');
    const desc = document.getElementById('descInp');
    const setDate = document.getElementById('setDateInp');
    const dueDate = document.getElementById('dueDateInp');
    class task {
        
        constructor(title,desc,setDate,dueDate){
            this.title = title.value;
            this.desc = desc.value;
            this.setDate = setDate.value;
            this.dueDate = dueDate.value;

        }
    }
    let currTask = new task(title,desc,setDate,dueDate);
    if (currTask.title.trim() === ''){
        alert("Title Required");
        return;
    }
    const taskHolder = document.getElementById('taskholder');
    const taskList = document.querySelector('.tasklists');
    const taskCard = document.createElement('div');
    taskCard.className = 'tasktask';

    const taskImg = document.createElement('div');
    taskImg.className = 'taskimg';
    taskImg.addEventListener('click', () => {
        taskImg.classList.toggle('is-complete');
    });

    const taskDetails = document.createElement('div');
    taskDetails.className = 'taskdeets';

    const taskTitle = document.createElement('h4');
    taskTitle.className = 'taskTitle';
    taskTitle.textContent = currTask.title;

    const taskDueDate = document.createElement('h5');
    taskDueDate.className = 'date';
    taskDueDate.textContent = currTask.dueDate
        ? `Due Date: ${currTask.dueDate}`
        : 'Due Date: Not set';

    taskDetails.appendChild(taskTitle);
    taskDetails.appendChild(taskDueDate);

    if (currTask.desc.trim() !== ''){
        const taskDesc = document.createElement('p');
        taskDesc.className = 'taskdesc';
        taskDesc.textContent = currTask.desc;
        taskDetails.appendChild(taskDesc);
    }

    if (currTask.setDate){
        taskCard.setAttribute('data-set-date', currTask.setDate);
    }

    taskCard.appendChild(taskImg);
    taskCard.appendChild(taskDetails);
    taskList.appendChild(taskCard);

    taskHolder.style.display = 'flex';
    title.closest('form').reset();
}
let body = document.getElementsByTagName('body')[0];
body.addEventListener('keypress', (event) => {
    if (event.key === " "){
        addTask();
    }
})

document.addEventListener("keypress", (event) => {
    if (event.key === "r"){reload()}});
