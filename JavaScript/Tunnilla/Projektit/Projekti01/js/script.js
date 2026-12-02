const form = document.addEventListener('submit', (event) =>{
    event.preventDefault();
    const lomake = document.querySelector("#lomake");
    const data = new FormData(lomake);
    console.log(data.nimi);
    console.log("Heippa");
})