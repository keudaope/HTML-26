let laskin = 1
const lista = document.querySelector("#list");
const button = document.querySelector("#addBtn");
button.addEventListener("click", () =>{
    console.log("böö");
    const li = document.createElement("li");
    li.textContent = `${laskin}. uusi tehtävä`;
    lista.append(li);
    laskin++;

})