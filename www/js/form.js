function prepareAdd() {
    currentContact = null;
    document.getElementById('formTitle').innerText = "Nouveau Contact";
    document.getElementById('contactForm').reset();
}

function prepareEdit() {
    if (!currentContact) return;

    document.getElementById('formTitle').innerText = "Modifier le contact";

    document.getElementById('displayName').value =
        currentContact.displayName || "";

    document.getElementById('phoneNumber').value =
        (currentContact.phoneNumbers && currentContact.phoneNumbers.length > 0)
            ? currentContact.phoneNumbers[0].value
            : "";

    document.getElementById('email').value =
        (currentContact.emails)
            ? currentContact.emails[0].value
            : "";

    document.getElementById('org').value =
        (currentContact.organizations)
            ? currentContact.organizations[0].name
            : "";
}

function saveContact() {
    const name = document.getElementById('displayName').value;
    const phone = document.getElementById('phoneNumber').value;

    if (!name || !phone) {
        alert("Nom et téléphone requis !");
        return;
    }

    const contact = currentContact || navigator.contacts.create();

    contact.displayName = name;
    contact.phoneNumbers = [new ContactField('mobile', phone, true)];

    contact.emails = [new ContactField('home',
        document.getElementById('email').value, false)];

    let org = new ContactOrganization();
    org.name = document.getElementById('org').value;
    contact.organizations = [org];

    contact.save(function () {
        alert("Contact enregistré !");
        getContacts();
        $.mobile.changePage("#homePage");
    }, showError);
}