function getContacts() {
    let options = new ContactFindOptions();
    options.multiple = true;
    options.hasPhoneNumber = true;

    let fields = ['*'];

    navigator.contacts.find(fields, showContacts, showError, options);
}

function showContacts(contacts) {
    let contactItems = '';

    for (const contact of contacts) {
        let firstNum = (contact.phoneNumbers && contact.phoneNumbers.length > 0)
            ? contact.phoneNumbers[0].value
            : "Aucun numéro";

        contactItems += `
            <li>
                <a href="#profilePage" onclick="getContact('${contact.id}')">
                    <img src="img/9131478.png">
                    <h2>${contact.displayName || "Sans nom"}</h2>
                    <p>${firstNum}</p>
                </a>
            </li>`;
    }

    const contactList = document.getElementById('contactList');
    contactList.innerHTML = contactItems;

    $(contactList).listview('refresh');
}