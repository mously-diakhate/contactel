function getContact(contactId) {
    let options = new ContactFindOptions();
    options.filter = contactId;
    options.multiple = false;

    let fields = ['id'];

    navigator.contacts.find(fields, function (contacts) {
        if (contacts.length > 0) {
            showContact(contacts);
        }
    }, showError, options);
}

function showContact(contacts) {
    if (contacts.length === 0) return;

    currentContact = contacts[0];

    let phoneHtml = '';

    if (currentContact.phoneNumbers) {
        currentContact.phoneNumbers.forEach(num => {
            phoneHtml += `
                <li>
                    <h2>Téléphone (${num.type || 'mobile'})</h2>
                    <p>${num.value}</p>
                </li>`;
        });
    }

    let contactDetails = `
        <li>
            <img src="img/9131478.png">
            <h2>${currentContact.displayName || "Sans nom"}</h2>
        </li>
        ${phoneHtml}
        <li>
            <h2>Email</h2>
            <p>${currentContact.emails ? currentContact.emails[0].value : 'Non renseigné'}</p>
        </li>
        <li>
            <h2>Organisation</h2>
            <p>${currentContact.organizations ? currentContact.organizations[0].name : 'Non renseigné'}</p>
        </li>
    `;

    const detailList = document.getElementById('contactDetailList');
    detailList.innerHTML = contactDetails;

    $(detailList).listview('refresh');
}

function deleteContact() {
    if (!currentContact) return;

    if (confirm("Voulez-vous vraiment supprimer " + currentContact.displayName + " ?")) {
        currentContact.remove(function () {
            alert("Contact supprimé !");
            getContacts();
            $.mobile.changePage("#homePage");
        }, showError);
    }
}