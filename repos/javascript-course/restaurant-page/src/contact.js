export default function loadContact() {

  const contact = document.createElement('div');

  const title = document.createElement('h1');
  title.textContent = 'Contacto';

  const phone = document.createElement('p');
  phone.textContent = '📞 123 456 789';

  const address = document.createElement('p');
  address.textContent = '📍 Calle Principal 123';

  contact.appendChild(title);
  contact.appendChild(phone);
  contact.appendChild(address);

  return contact;
}