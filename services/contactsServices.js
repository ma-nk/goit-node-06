import Contact from "../models/Contact.js";

export const listContacts = (filter) => Contact.findAll({ where: filter });

export const getContactById = (filter) => Contact.findOne({ where: filter });

export const removeContact = (filter) => Contact.destroy({ where: filter });

export const addContact = (data) => Contact.create(data);

export const updateContact = async (filter, data) => {
  const [count] = await Contact.update(data, { where: filter });
  if (count === 0) return null;
  return Contact.findOne({ where: filter });
};

export const updateStatusContact = async (filter, data) => {
  const [count] = await Contact.update(data, { where: filter });
  if (count === 0) return null;
  return Contact.findOne({ where: filter });
};
