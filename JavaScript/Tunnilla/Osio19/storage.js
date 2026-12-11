const info = document.querySelector("#info"); 
const key = "opiskelijat";
export function loadTasks()
{
    const data = localStorage.getItem(key);
    const jotain = JSON.parse(data);
    for(const tieto of jotain)
    {
        info.textContent += tieto.etunimi + " " + tieto.sukunimi + " " + tieto.sähköposti;
    }
    return JSON.parse(data) ?? [];
}

export function saveTasks(tasks)
{
    const form = document.querySelector("#form");
    const taulu = loadTasks();
    const objekti = {
        "etunimi": tasks.get("enimi"),
        "sukunimi": tasks.get("snimi"),
        "sähköposti": tasks.get("email")
    }
    taulu.push(objekti);
    localStorage.setItem(key, JSON.stringify(taulu));
    
}