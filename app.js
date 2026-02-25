document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('booking-form');
    
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = bookingForm[0].value;
        const email = bookingForm[1].value;
        const dateTime = bookingForm[2].value;

        if (name && email && dateTime) {
            alert(`Prenotazione ricevuta per ${name} il ${dateTime}.`);
            saveBooking(name, email, dateTime);
            bookingForm.reset();
        }
    });

    function saveBooking(name, email, dateTime) {
        const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
        bookings.push({ name, email, dateTime });
        localStorage.setItem('bookings', JSON.stringify(bookings));
    }

    // Funzione per caricare le prenotazioni dal localStorage (se necessario)
    function loadBookings() {
        const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
        console.log(bookings);
    }

    loadBookings();

    // Funzione per gestire il passaggio alla dark mode
    const toggleDarkMode = () => {
        document.body.classList.toggle('dark-mode');
        const mode = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
        localStorage.setItem('mode', mode);
    };

    // Controlla il tema salvato
    const savedMode = localStorage.getItem('mode');
    if (savedMode === 'dark') {
        toggleDarkMode();
    }

    // Aggiungi un listener per un eventuale pulsante per la dark mode
    const darkModeButton = document.createElement('button');
    darkModeButton.textContent = 'Toggle Dark Mode';
    darkModeButton.addEventListener('click', toggleDarkMode);
    document.body.insertBefore(darkModeButton, document.body.firstChild);
});