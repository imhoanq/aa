import bcrypt from "bcryptjs";
import db from "../../models/index.js";
import { get } from "mongoose";
import { raw } from "body-parser";
import { where } from "sequelize";
import { up } from "../../migrations/create-user.js";

const salt = bcrypt.genSaltSync(10);

const createNewUser = async (data) => {
  return new Promise(async (resolve, reject) => {
    try {
      let hashPasswordFromBcrypt = await letHashPassword(data.password);
      await db.User.create({
        email: data.email,
        password: hashPasswordFromBcrypt,
        firstName: data.firstName,
        lastName: data.lastName,
        address: data.address,
        gender: data.gender == 1 ? true : false,
        roleId: data.roleId,
      });
      resolve("ok create a new user succeed!");
    } catch (e) {
      reject(e);
    }
  });
};

const letHashPassword = (password) => {
  return new Promise(async (resolve, reject) => {
    try {
      let hash = bcrypt.hashSync(password, salt);
      resolve(hash);
    } catch (e) {
      reject(e);
    }
  });
};

const getAllUser = () => {
  return new Promise(async (resolve, reject) => {
    try {
      let users = db.User.findAll({
        raw: true,
      });
      resolve(users);
    } catch (e) {
      reject(e);
    }
  });
};

const getUserInfoByID = (userID) => {
  return new Promise(async (resolve, reject) => {
    try {
      let user = await db.User.findOne({
        where: { id: userID },
        raw: true,
      });
      if (user) {
        resolve(user);
      } else {
        resolve({});
      }
    } catch (e) {
      reject(e);
    }
  });
};

let updateUserData = (data) => {
  return new Promise(async (resolve, reject) => {
    try {
      let user = await db.User.findOne({
        where: { id: data.id },
      });
      if (user) {
        user.firstName = data.firstName;
        user.lastName = data.lastName;
        user.address = data.address;
        await user.save();

        let allUser = await db.User.findAll();
        resolve(allUser);
      } else {
        resolve();
      }
      await db.User.update({});
    } catch (e) {
      console.log(e);
      reject(e);
    }
  });
};

let deleteUserById = async (req, res) => {
  let id = req.query.id;
  if (id) {
    await CRUDService.deleteUserById(id);
    return res.send("delete user succeed!");
  } else {
    return res.send("user not found");
  }
};

module.exports = {
  createNewUser: createNewUser,
  getAllUser: getAllUser,
  getUserInfoByID: getUserInfoByID,
  updateUserData: updateUserData,
  deleteUserById: deleteUserById,
};
