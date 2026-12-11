
async function haeKayttajat() {
  const loader = document.querySelector("#loader");

  loader.hidden = false;

  try {
    const response = await fetch("https://dummyjson.com/users");

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    const users = data.users;

    console.log(users);

    // Odotetaan 10 sekuntia
    await new Promise(resolve => setTimeout(resolve, 3000));

    lisaaKayttajaListaan(users);

  } catch (error) {
    console.log("Ups, tuli virhe", error);

  } finally {
    loader.hidden = true;
  }
}

function lisaaKayttajaListaan(users) {
  const kaikki = document.querySelector("#kaikki");
  const lista = document.createElement("ul");

  for (const user of users) {
    const kayttaja = document.createElement("li");

    kayttaja.append(
      `${user.firstName} ${user.lastName}`,
      document.createElement("br"),
      user.email
    );

    lista.append(kayttaja);
  }

  kaikki.append(lista);
}

haeKayttajat();

