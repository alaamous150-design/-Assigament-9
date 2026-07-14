var changePhotoBtn = document.getElementById('changePhotoBtn');
var photoinput = document.getElementById('photoinput');
var userImage = document.getElementById('userImage');
var usericon = document.getElementById('usericon');
var contactName = document.getElementById('contactName');
var contactPhone = document.getElementById('contactPhone');
var contactEmail = document.getElementById('contactEmail');
var searchitem = document.getElementById('searchitem');
var contactsContainer = document.getElementById("contactsContainer");
var accessele = document.getElementById("accessele");
var isFavorite = false;
var isEmergency = false;
var updateIndex = -1;

function openFile() {
    photoinput.click();
}
function changePhoto() {
    var file = photoinput.files[0];

    if (file) {

        var imageURL = URL.createObjectURL(file);

        userImage.src = imageURL;

        userImage.classList.remove("d-none");

        usericon.classList.add("d-none");
    }


};
function toggleFavoriteBtn() {

    isFavorite = !isFavorite;

    var btn = document.getElementById("favoriteBtn");

    if (isFavorite) {
        btn.classList.remove("btn-outline-warning");
        btn.classList.add("btn-warning");
    } else {
        btn.classList.remove("btn-warning");
        btn.classList.add("btn-outline-warning");
    }

};
function toggleEmergencyBtn() {

    isEmergency = !isEmergency;

    var btn = document.getElementById("emergencyBtn");

    if (isEmergency) {
        btn.classList.remove("btn-outline-danger");
        btn.classList.add("btn-danger");
    } else {
        btn.classList.remove("btn-danger");
        btn.classList.add("btn-outline-danger");
    }

};

var contacts = []
function adddata() {

    var data = {

        fname: contactName.value,
        phone: Number(contactPhone.value),
        email: contactEmail.value,

        favorite: isFavorite,
        emergency: isEmergency

    };

    contacts.push(data);

    displayContacts(contacts);
    displayAccess();

    clearform();

};
function displayContacts(arr) {

    contactsContainer.innerHTML = "";

    for (var i = 0; i < arr.length; i++) {

        contactsContainer.innerHTML += `
        <div class="col-md-4 mb-3">
            <div class="card p-3">
                <h5>${arr[i].fname}</h5>
                <p>${arr[i].phone}</p>
                <p>${arr[i].email}</p>
                <button class="btn btn-warning"
                        onclick="editContact(${i})">
                    Edit
                </button>
            </div>
        </div>
        `;
    }
}

function clearform() {

    contactName.value = "";
    contactPhone.value = "";
    contactEmail.value = "";

    photoinput.value = "";

    userImage.src = "";
    userImage.classList.add("d-none");

    usericon.classList.remove("d-none");

    updateIndex = -1;

    isFavorite = false;
    isEmergency = false;

    document.getElementById("favoriteBtn").className = "btn btn-outline-warning";
    document.getElementById("emergencyBtn").className = "btn btn-outline-danger";

    document.getElementById("addBtn").innerHTML = "Add Contact";

};
var cards = [
    {
        icon: 'fa-users',
        color: 'bg-info',
        title: 'Total',
        value: 0
    },
    {
        icon: 'fa-star',
        color: 'bg-warning',
        title: 'Favorites',
        value: 0
    },
    {
        icon: 'fa-heart-pulse',
        color: 'bg-danger',
        title: 'Emergency',
        value: 0
    }
];

var container = document.getElementById("cardsContainer");

for (let i = 0; i < cards.length; i++) {

    container.innerHTML += `
        <div class="col-md-4">
            <div id="cardele">
                <div class="logo-card ${cards[i].color}">
                    <i class="fa-solid ${cards[i].icon}"></i>
                </div>
                <div class="ms-3">
                    <small class="text-secondary d-block">${cards[i].title}</small>
                    <h5 class="mb-0">${cards[i].value}</h5>
                </div>
            </div>
        </div>
    `;
}
function searchfun() {
    var term = searchitem.value.trim().toLowerCase()
    var result = []
    for (var i = 0; i < contacts.length; i++) {
        if (
            contacts[i].fname.toLowerCase().includes(term) ||
            contacts[i].phone.toString().includes(term) ||
            contacts[i].email.toLowerCase().includes(term)
        ) {
            result.push(contacts[i])
        }
    }
    displayContacts(result);
};var access = [
    {
        icon: "fa-star",
        title: "Favorites",
        subTitle: "Quick access",
        color: "bg-warning"
    },
    {
        icon: "fa-heart-pulse",
        title: "Emergency",
        subTitle: "Emergency Contacts",
        color: "bg-danger"
    }
];

function displayAccess() {

    var favoriteCount = 0;
    var emergencyCount = 0;

    for (var i = 0; i < contacts.length; i++) {

        if (contacts[i].favorite) {
            favoriteCount++;
        }

        if (contacts[i].emergency) {
            emergencyCount++;
        }
    }

    document.getElementById("accessele").innerHTML = `

    <!-- Favorites -->
    <div class="access-card mb-4">

        <div class="access-header favorite-header">

            <div class="d-flex align-items-center gap-3">

                <div class="access-icon bg-warning">
                    <i class="fa-solid fa-star text-white"></i>
                </div>

                <div>
                    <h4 class="mb-0">Favorites</h4>
                    <small>Quick access</small>
                </div>

            </div>

        </div>

        <div class="access-body">

    ${
        favoriteCount == 0
        ? "<p class='text-secondary'>No favorites yet</p>"
        : `
            <h5>${favoriteCount} Favorite Contact(s)</h5>

            <button class="btn btn-warning mt-2"
            onclick="showFavorites()">
                View Favorites
            </button>
        `
    }

</div>
    </div>

    <!-- Emergency -->

    <div class="access-card">

        <div class="access-header emergency-header">

            <div class="d-flex align-items-center gap-3">

                <div class="access-icon bg-danger">
                    <i class="fa-solid fa-heart-pulse text-white"></i>
                </div>

                <div>
                    <h4 class="mb-0">Emergency</h4>
                    <small>Urgent contacts</small>
                </div>

            </div>

        </div>

        <div class="access-body">

    ${
        emergencyCount == 0
        ? "<p class='text-secondary'>No emergency contacts</p>"
        : `
            <h5>${emergencyCount} Emergency Contact(s)</h5>

            <button class="btn btn-danger mt-2"
            onclick="showEmergency()">
                View Emergency
            </button>
        `
    }

</div>

    </div>
    `;
}
displayAccess();
function showFavorites() {

    var favorites = [];

    for (var i = 0; i < contacts.length; i++) {

        if (contacts[i].favorite) {
            favorites.push(contacts[i]);
        }

    }

    displayContacts(favorites);

}
function showEmergency() {

    var emergency = [];

    for (var i = 0; i < contacts.length; i++) {

        if (contacts[i].emergency) {
            emergency.push(contacts[i]);
        }

    }

    displayContacts(emergency);

}
function showAllContacts() {
    displayContacts(contacts);
}