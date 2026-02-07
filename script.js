const userCardsContainer = document.getElementById('userCards');
const searchInput = document.getElementById('search');
const darkModeToggle = document.getElementById('darkModeToggle');

let users = [];

fetch('https://jsonplaceholder.typicode.com/users')
.then(res => res.json())
.then(data => {
    users = data;
    displayUser(users);
});

function displayUser(users){
    userCardsContainer.innerHTML = '';
    users.forEach(user => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <h2>${user.name}</h2>
            <p>${user.email}</p>
            <p>${user.phone}</p>
            <p>${user.address.city}, ${user.address.street}</p>
        `;
        userCardsContainer.appendChild(card);
    });
}

    

darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});