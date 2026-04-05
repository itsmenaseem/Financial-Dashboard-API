"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findUserByEmail = findUserByEmail;
exports.findUserById = findUserById;
exports.createUser = createUser;
exports.getAllUser = getAllUser;
exports.updateUserById = updateUserById;
const user_model_1 = require("./user.model");
function findUserByEmail(email) {
    return user_model_1.User.findOne({ email }).select("+password");
}
function findUserById(id) {
    return user_model_1.User.findById(id);
}
function createUser(data) {
    return user_model_1.User.create({
        ...data,
    });
}
function getAllUser(page, limit) {
    return user_model_1.User.find({})
        .sort({ createdAt: -1 })
        .limit(limit)
        .skip(limit * (page - 1));
}
function updateUserById(id, data) {
    return user_model_1.User.findByIdAndUpdate(id, { $set: data }, { new: true });
}
//# sourceMappingURL=user.repository.js.map