import Contact from "../models/Contact.js";

async function listContacts() {
  return await Contact.findAll();
}

async function getContactById(contactId) {
  return await Contact.findByPk(contactId);
}

async function removeContact(contactId) {
  const contact = await getContactById(contactId);
  if (!contact) {
    return null;
  }
  await Contact.destroy({ where: { id: contactId } });
  return contact;
}

async function addContact(name, email, phone) {
  return await Contact.create({ name, email, phone });
}

async function updateContact(contactId, data) {
  const contact = await getContactById(contactId);
  if (!contact) {
    return null;
  }
  return await contact.update(data);
}

async function updateStatusContact(contactId, body) {
  const contact = await getContactById(contactId);
  if (!contact) {
    return null;
  }
  return await contact.update(body);
}

export {
  listContacts,
  getContactById,
  removeContact,
  addContact,
  updateContact,
  updateStatusContact,
};
