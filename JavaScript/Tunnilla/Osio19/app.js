import { saveTasks } from "./storage.js";
// import { loadTasks } from "./storage.js";

function kokoa()
{
    const form = document.querySelector('#form');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);


      saveTasks(data);

});
}

kokoa();