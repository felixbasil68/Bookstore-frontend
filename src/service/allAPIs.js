import commonAPI from "./commonAPI";
import { serverURL } from "./ServerURL";

// api calls

// register
export const registerAPI = async (reqBody) => {
    return await commonAPI("POST", `${serverURL}/register`, reqBody)
}
//login api
export const loginAPI = async (reqBody) => {
    return await commonAPI("POST", `${serverURL}/login`, reqBody)
}

// Google api
export const googleLoginAPI = async (reqBody) => {
    return await commonAPI("POST", `${serverURL}/google-login`, reqBody)
}


// add book
export const addBookAPI = async (reqBody, reqHeader) => {
    return await commonAPI("POST", `${serverURL}/add-book`, reqBody, reqHeader)
}

// get home books
export const getHomeBooksAPI = async () => {
    return await commonAPI("GET", `${serverURL}/home-books`)
}

// get all books-user
export const getAllBooksAPI = async (searchKey,reqHeader) => {
    return await commonAPI("GET", `${serverURL}/all-books?search=${searchKey}`, {}, reqHeader)
}

// get all user added books
export const getAllUserAddedBooksAPI = async (reqHeader) => {
    return await commonAPI("GET", `${serverURL}/user-books`, {}, reqHeader)
}
// delete book
export const removeUserAddedBookAPI = async (id, reqHeader) => {
    return await commonAPI("DELETE", `${serverURL}/remove-book/${id}`, {}, reqHeader)
}

// get user brought book
export const getUserBoughtBookAPI = async (reqHeader) => {
    return await commonAPI("GET", `${serverURL}/user-boughtbook`, {}, reqHeader)
}

// view Book
export const viewBookAPI = async (id, reqHeader) => {
  return await commonAPI("GET", `${serverURL}/view-book/${id}`, {}, reqHeader)
}

// user profile update
export const updateUserProfileAPI = async (reqBody, reqHeader) => {
    return await commonAPI("PUT", `${serverURL}/update-profile`, reqBody, reqHeader)
}

// payment
export const makePaymentAPI = async (reqBody, reqHeader) => {
  return await commonAPI("POST", `${serverURL}/make-payment`,reqBody,reqHeader)
}



// -------------ADMIN------------------
// get all book
export const getallAdminBooks = async (reqHeader) => {
    return await commonAPI("GET", `${serverURL}/admin-allbook`, {}, reqHeader)
}

// approve Book
export const approveBookAPI = async(id, reqHeader)=>{
    return await commonAPI("PUT", `${serverURL}/admin-update/${id}`, {}, reqHeader)
}

// user profile update
export const updateAdminProfileAPI = async (reqBody, reqHeader) => {
    return await commonAPI("PUT", `${serverURL}/admin-updateprofile`, reqBody, reqHeader);
}

// get all for Admin users
export const getAllUsersAPI = async (reqHeader) => {
    return await commonAPI(`GET`, `${serverURL}/admin-allusers`, {}, reqHeader)
}