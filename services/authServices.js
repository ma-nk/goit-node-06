import User from "../models/User.js";

export const findUser = (filter) => User.findOne({ where: filter });

export const saveUser = (data) => User.create(data);

export const updateUser = (filter, data) => User.update(data, { where: filter });
