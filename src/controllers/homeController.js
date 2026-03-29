import db from "../../models/index.js";
import CRUDService from "../services/serviceCRUD.js";
const getHomePage = async (req, res) => {
  try {
    let data = await db.User.findAll();
    return res.render("homePage.ejs", {
      data: JSON.stringify(data),
    });
  } catch (error) {
    console.log(error);
  }
  return res.render("homePage.ejs");
};

const getCRUD = (req, res) => {
  return res.render("crud.ejs");
};

const postCRUD = async (req, res) => {
  let message = await CRUDService.createNewUser(req.body);
  return res.send("post crud from server");
};

const displayGetCRUD = async (req, res) => {
  let data = await CRUDService.getAllUser();
  console.log("----------------");
  console.log(data);
  console.log("----------------");
  let getAllUser = await CRUDService.getAllUser();

  return res.render("displayCRUD.ejs", {
    dataTable: data,
  });
};

const putCRUD = async (req, res) => {
  let data = req.body;
  let allUser = await CRUDService.updateUserData(data);
  return res.render("displayCRUD.ejs", {
    dataTable: allUser,
  });
};

const getEditCRUD = async (req, res) => {
  let userId = req.query.id;
  console.log(userId);
  if (userId) {
    let userData = await CRUDService.getUserInfoByID(userId);
    return res.render("editCRUD.ejs", {
      user: userData,
    });
  } else {
    return res.send("User not found");
  }
};

const deleteCRUD = async (req, res) => {
  try {
    let userId = req.query.id;

    if (!userId) {
      return res.send("User not found");
    }

    let user = await db.User.findOne({
      where: { id: userId },
    });

    if (!user) {
      return res.send("User not found");
    }

    await user.destroy();

    return res.redirect("/get-crud");
  } catch (e) {
    console.log(e);
    return res.send("Error from server");
  }
};

module.exports = {
  getHomePage: getHomePage,
  getCRUD: getCRUD,
  postCRUD: postCRUD,
  displayGetCRUD: displayGetCRUD,
  getEditCRUD: getEditCRUD,
  putCRUD: putCRUD,
  deleteCRUD: deleteCRUD,
};
