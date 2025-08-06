    const API_URL = 'https://jsonplaceholder.typicode.com/users';

const contactsContainer = document.getElementById('contactsContainer');
const addContactForm = document.getElementById('addContactForm');
const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const searchInput = document.getElementById('searchInput');

let contacts = [];


async function fetchContacts() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    contacts = data.slice(0, 5).map(user => ({
      id: user.id,
      name: user.name,
      phone: user.phone || 'N/A'
    }));
    renderContacts();
  } catch (error) {
    console.error('Error fetching contacts:', error);
  }
}


function renderContacts(filter = '') {
  contactsContainer.innerHTML = '';

  const filtered = contacts.filter(contact => {
    const term = filter.toLowerCase();
    return (
      contact.name.toLowerCase().includes(term) ||
      contact.phone.toLowerCase().includes(term)
    );
  });

  if (filtered.length === 0) {
    contactsContainer.innerHTML = '<p>No contacts found.</p>';
    return;
  }

  filtered.forEach(contact => {
    const div = document.createElement('div');
    div.className = 'contact';
    div.innerHTML = `
      <strong>${contact.name}</strong><br/>
      ${contact.phone}<br/>
      <button onclick="deleteContact(${contact.id})">Delete</button>
    `;
    contactsContainer.appendChild(div);
  });
}


addContactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const newContact = {
    id: Date.now(),
    name: nameInput.value.trim(),
    phone: phoneInput.value.trim()
  };

  if (!newContact.name || !newContact.phone) {
    alert('Both name and phone are required.');
    return;
  }

  try {
    await fetch(API_URL, {
      method: 'POST',
      body: JSON.stringify(newContact),
      headers: {
        'Content-type': 'application/json; charset=UTF-8'
      }
    });

    contacts.unshift(newContact);
    renderContacts(searchInput.value);

    nameInput.value = '';
    phoneInput.value = '';
  } catch (error) {
    console.error('Failed to add contact:', error);
  }
});


function deleteContact(id) {
  contacts = contacts.filter(contact => contact.id !== id);
  renderContacts(searchInput.value);
}


searchInput.addEventListener('input', (e) => {
  const filter = e.target.value;
  renderContacts(filter);
});


fetchContacts();