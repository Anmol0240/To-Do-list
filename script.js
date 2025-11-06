const taskinput = document.getElementById("task");
const addbtn = document.getElementById("add");
const list = document.getElementById("list");

list.innerHTML='';

function addtask(){
    const tasktext=taskinput.value.trim();
    if(tasktext==" "){
        alert("Pleade Enter a Task!");
        return;
    }
     const lis=document.createElement("li");
    lis.textContent=tasktext;
    list.appendChild(lis);


    const delbtn =document.createElement('button');
    delbtn.innerText='X';
    delbtn.style=marginLeft='10px';
    delbtn.id='delete-btn';

    lis.appendChild(delbtn);

    delbtn.onclick = function(){
        lis.remove();
    };

    taskinput.value='';

}

    



addbtn.addEventListener('click',addtask);

