import { TbBooks } from "react-icons/tb";
import { LuUsers } from "react-icons/lu";
import { IoDocumentSharp } from "react-icons/io5";
import AdminHeader from "../Components/AdminHeader";
import AdminSidebar from "../Components/AdminSidebar";
import { useEffect, useState } from "react";
import { getAllBooksAPI, getAllUsersAPI } from "../../service/allAPIs";

function AdminDashboard() {
  const [allUsers,setAllusers]=useState(0)
  const [allBooks,setAllboooks]=useState(0)
  const [token,setToken]=useState("")

  const getData = async () => {
  // reqHeader
  const reqHeader = {
    "Authorization": `Bearer ${token}`
  }

  try {
    const result = await getAllBooksAPI(reqHeader)
    console.log(result);
    setAllboooks(result?.data?.length)
    const result2 = await getAllUsersAPI(reqHeader)
    console.log(result2);
    setAllusers(result2?.data?.length)
  } catch (error) {
    console.log(error);
  }
}
useEffect(()=>{
  if(sessionStorage.getItem("token")){
    setToken(sessionStorage.getItem("token"))
  }
  getData()

},[token])
  
  return (
    <>
      <AdminHeader />
      <div className="md:grid grid-cols-5 gap-2">
        <div className="col-span-1">
          <AdminSidebar />
        </div>
        
        <div className="col-span-4 p-10">
          {/* Main dashboard content */}
          <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
          
          {/* Stats cards grid */}
          <div className="md:grid grid-cols-3 gap-6">
            <div className="md:px-5 my-5 md:my-0">
              <div className="bg-blue-900 p-6 flex items-center text-2xl rounded-lg text-white shadow-lg">
                <TbBooks className="text-3xl" />
                <div className="flex flex-col ms-4">
                  <h3 className="text-lg font-semibold">Total No: of Books</h3>
                  <span className="text-3xl font-bold mt-2">{allBooks}</span>
                </div>
              </div>
            </div>

            <div className="md:px-5 my-5 md:my-0">
              <div className="bg-green-900 p-6 flex items-center text-2xl rounded-lg text-white shadow-lg">
                <LuUsers className="text-3xl" />
                <div className="flex flex-col ms-4">
                  <h3 className="text-lg font-semibold">Total No: of Users</h3>
                  <span className="text-3xl font-bold mt-2">{allUsers}</span>
                </div>
              </div>
            </div>

            <div className="md:px-5 my-5 md:my-0">
              <div className="bg-yellow-900 p-6 flex items-center text-2xl rounded-lg text-white shadow-lg">
                <IoDocumentSharp className="text-3xl" />
                <div className="flex flex-col ms-4">
                  <h3 className="text-lg font-semibold">Job Applications</h3>
                  <span className="text-3xl font-bold mt-2">50</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default AdminDashboard