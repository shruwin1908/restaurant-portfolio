document.addEventListener('DOMContentLoaded', () => {
    const portfolioForm = document.getElementById('portfolio-form');
    const selectRequestType = document.getElementById('request-type');
    const formTextarea = document.getElementById('user-message');
    const searchInput = document.getElementById('menu-search');
    const menuCards = document.querySelectorAll('.menu-card');

    // 1. LIVE MENU SEARCH FUNCTIONALITY
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase().trim();

        menuCards.forEach(card => {
            const dishName = card.querySelector('h3').textContent.toLowerCase();
            const dishDescription = card.querySelector('p').textContent.toLowerCase();

            if (dishName.includes(searchTerm) || dishDescription.includes(searchTerm)) {
                card.style.display = 'flex';
                card.style.opacity = '1';
            } else {
                card.style.display = 'none';
            }
        });
    });

    // 2. DYNAMIC INPUT PLACEHOLDERS
    selectRequestType.addEventListener('change', (e) => {
        const choice = e.target.value;
        if (choice === 'reservation') {
            formTextarea.placeholder = "Please note down the date, time, and number of guests expected...";
        } else if (choice === 'delivery') {
            formTextarea.placeholder = "Specify items or choice of Family Pack (Veg / Non-Veg) along with your full home delivery address...";
        } else {
            formTextarea.placeholder = "How can Shrubz Corner help you today?";
        }
    });

    // 3. FORM SUBMISSION INTERCEPTOR
    portfolioForm.addEventListener('submit', (event) => {
        event.preventDefault(); 

        const type = selectRequestType.value;
        const name = document.getElementById('user-name').value;

        if (type === 'reservation') {
            alert(`Vanakkam! Your table reservation request has been logged. Shrubz Corner will contact you shortly.`);
        } else if (type === 'delivery') {
            alert(`Vanakkam! Your delivery food tracking order request is now processing successfully.`);
        } else {
            alert(`Thank you, ${name}! Your inquiry has been submitted successfully.`);
        }

        portfolioForm.reset(); 
    });
});