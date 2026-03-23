
let currentContact = null;

function showError(error) {
    console.log("Erreur : " + error);
}

document.addEventListener('deviceready', getContacts);