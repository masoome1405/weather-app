const usersContainer = document.querySelector("#users")
const loadBtn = document.querySelector("#load-btn")
const summaryEl = document.querySelector("#summary")
const statusEl = document.querySelector("#status")
const allBtn = document.querySelector("#filter-all")
const maleBtn = document.querySelector("#filter-male")
const femaleBtn = document.querySelector("#filter-female")
let currentFilter = "all";
const users = [];
const URL = "https://randomuser.me/api/?results=8";
async function loadUsers() {
    statusEl.textContent = "در حال دریافت اطلاعات...";
    try {
        const response = await fetch(URL)

        if (!response.ok) {
            throw new Error("HTTP " + response.status);

        }
        const data = await response.json();
        users.length = 0;
        users.push(...data.results);
        renderUsers();

    } catch (error) {
        statusEl.textContent = "دریافت اطلاعات با مشکل مواجه شد";
    }


}
function renderUsers() {
    usersContainer.innerHTML = "";
   
    for (const user of users) {
        
        if (currentFilter === "all" || user.gender === currentFilter) {
           
            const card = document.createElement("div");
            card.className = "user-card";
            const image = document.createElement("img");
            image.className = "user-image";
            image.src = user.picture.large;
            const lastName = document.createElement("p")
            lastName.className = "user-name"
            lastName.textContent = user.name.first + " " + user.name.last;
            const country = document.createElement("p");
            country.className = "user-country";
            country.textContent = user.location.country;
            const age = document.createElement("span");
            age.className = "user-age";
            age.textContent = user.dob.age.toLocaleString("fa-IR") + " " + "ساله";
            const email = document.createElement("p");
            email.className = "user-email"
            email.textContent = user.email;
            card.append(image);
            card.append(lastName);
            card.append(country);
            card.append(age);
            card.append(email);
            usersContainer.append(card);

        }


    }
    if (usersContainer.children.length === 0) {
    statusEl.textContent = "کاربری پیدا نشد";
}else {
    statusEl.textContent = "";
}
    summaryEl.textContent = usersContainer.children.length.toLocaleString("fa-IR") + " کاربر نمایش داده شده";

}
function updateActiveButton(selectedBtn) {
    allBtn.classList.remove("active");
    maleBtn.classList.remove("active");
    femaleBtn.classList.remove("active");
    selectedBtn.classList.add("active");



}
loadBtn.addEventListener("click", loadUsers);
femaleBtn.addEventListener("click", function () {
    currentFilter = "female";
    renderUsers();
    updateActiveButton(femaleBtn);

});
allBtn.addEventListener("click", function () {
    currentFilter = "all";
    renderUsers();
    updateActiveButton(allBtn);

});
maleBtn.addEventListener("click", function () {
    currentFilter = "male";
    renderUsers();
    updateActiveButton(maleBtn);
}
);



