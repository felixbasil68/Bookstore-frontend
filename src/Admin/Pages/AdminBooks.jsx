import React, { useState } from 'react';
import AdminHeader from '../Components/AdminHeader';
import AdminSidebar from '../Components/AdminSidebar';
import { approveBookAPI, getallAdminBooks, getAllUsersAPI } from '../../service/allAPIs';
import { useEffect } from 'react';

function AdminBooks() {

  const [bookListStatus, setBookListStatus] = useState(true);
  const [userListStatus, setUserListStatus] = useState(false);
  const [token, setToken] = useState("")
  const [allBooks, setAllBooks] = useState([])
  const [userList, setUserList] = useState([])

  const getAllBooks = async () => {
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    try {
      const result = await getallAdminBooks(reqHeader)
      console.log(result)
      if (result.status == 200) {
        setAllBooks(result.data)
      }

    } catch (error) {
      console.log(error)

    }
  }
  console.log(allBooks);

  // approve book
  const approveBook = async (id) => {
    // reqHeader
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    try {
      const result = await approveBookAPI(id, reqHeader)
      console.log(result);
      getAllBooks()
    } catch (error) {
      console.log(error);
    }
  }

  // get all user
  const getAllUsers = async () => {
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    try {
      const result = await getAllUsersAPI(reqHeader)
      console.log(result);
      if (result.status == 200) {
        setUserList(result.data)

      }

    } catch (error) {
      console.log(error);


    }
  }
  console.log(userList);




  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
    }
    if (token) {
      getAllBooks()
      getAllUsers()
    }
  }, [token])

  return (
    <>
      <AdminHeader />

      <div className="md:grid grid-cols-5 gap-2">

        <div className="col-span-1">
          <AdminSidebar />
        </div>

        <div className="col-span-4 p-10">
          <h1 className="text-3xl text-center font-bold">All Collections</h1>

          <div className="flex justify-center items-center my-8 font-medium text-lg">

            <p onClick={() => { setUserListStatus(false); setBookListStatus(true); }} className={bookListStatus ? "text-blue-500 p-4 border-gray-200 border-t border-l border-r rounded cursor-pointer" : "p-4 border-b border-gray-200 cursor-pointer"}>Books</p>

            <p onClick={() => { setUserListStatus(true); setBookListStatus(false); }} className={userListStatus ? "text-blue-500 p-4 border-gray-200 border-t border-l border-r rounded cursor-pointer" : "p-4 border-b border-gray-200 cursor-pointer"}> Users</p>

          </div>

          {/* books */}
          {bookListStatus &&
            <div className='md:grid grid-cols-4 w-full my-5'>
              {
                allBooks?.length > 0 ?
                  allBooks?.map((book, index) => (
                    <div key={index} className='shadow rounded p-3 mx-4'>
                      <img
                        width={"100%"}
                        height={"300px"}
                        src={book?.imageURL}
                        alt=""
                      />
                      <div className='flex flex-col justify-center items-center'>
                        <p className='text-blue-700 font-bold text-lg'>{book?.title}</p>
                        <p>{book?.author}</p>
                        <p className='text-red-700 font-bold'>₹{book?.discountPrice}</p>
                      </div>
                      {
                        book?.status == "pending" ?
                          <button type='button' onClick={() => approveBook(book?._id)} className='w-full mt-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white transtion'>Approve</button>
                          :
                          book?.status == "approved" ?
                            <img src="https://e7.pngegg.com/pngimages/302/913/png-clipart-approved-approved-thumbnail.png" style={{ width: "50px", borderRadius: "50%" }} alt="" />
                            :
                            <p className='mt-3 text-center text-white bg-red-400 rounded'>SOLD</p>
                      }


                    </div>

                  ))

                  :
                  <p>No Book added</p>
              }


            </div>}


          {/* users */}
          {userListStatus &&
            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {
                  userList?.length > 0 ?
                    userList?.map((user, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow">
                        <div className="mb-2">
                          <p className="text-sm text-gray-500 font-medium">ID</p>
                          <p className="text-gray-800 font-mono text-sm truncate">{user?._id}</p>
                        </div>

                        {/* User Info Section */}
                        <div className="flex items-center space-x-4">
                          {/* Avatar/Initials */}
                          <div className="shrink-0">
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                              <img className='rounded-full' src="https://img.freepik.com/premium-vector/man-avatar-profile-picture-vector-illustration_268834-538.jpg" width="80" height="80" alt="" />
                            </div>
                          </div>

                          {/* User Details */}
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900">{user?.username || 'User'}</h3>
                            <p className="text-gray-600 truncate">{user?.email || 'No email'}</p>
                          </div>
                        </div>
                      </div>
                    ))
                    :
                    <p className="text-center text-gray-500 col-span-full">No users found</p>
                }
              </div>
            </div>
          }
        </div>

      </div>
    </>
  );
}

export default AdminBooks;