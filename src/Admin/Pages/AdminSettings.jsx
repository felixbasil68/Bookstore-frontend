import React, { useContext, useEffect, useState } from 'react'
import AdminSidebar from '../Components/AdminSidebar'
import AdminHeader from '../Components/AdminHeader'
import { serverURL } from '../../service/ServerURL'
import { updateAdminProfileAPI } from '../../service/allAPIs'
import { toast } from 'react-toastify'
import { adminUpdateContext } from '../../ContextAPI/ContextShare'

function AdminSettings() {
  const [existingProfile, setExistingProfile] = useState("")
  const [preview, setpreview] = useState("")
  const [token, setToken] = useState("")
  const {setAdminEditResponse}=useContext(adminUpdateContext)
  const [adminData, setAdminData] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    profileImage: ""

  })
  console.log(adminData, existingProfile);

  const handleUploadImage = (e) => {
    console.log(e);
    setAdminData({ ...adminData, profileImage: e.target.files[0] })
    setpreview(URL.createObjectURL(e.target.files[0]))

  }

  const handleUpdate = async () => {
    const { username, password, confirmPassword, profileImage } = adminData
    console.log(username, password, confirmPassword, profileImage);
    if (!username || !password || !confirmPassword) {
      toast.warning("Fill The Form Completely!!!")

    } else {
      if (password !== confirmPassword) {
        toast.warning(`Password and Confirm Password must be same!!!`)
      } else {
        // reqHeader
        const reqHeader = {
          "Authorization": `Bearer ${token}`
        }

        const reqBody = new FormData()
        reqBody.append("username", username)
        reqBody.append("password", password)
        reqBody.append("profileImage", profileImage)

        if (preview) {
          const result = await updateAdminProfileAPI(reqBody, reqHeader)
          console.log(result);
          if (result.status == 200) {
            sessionStorage.setItem("existingUser", JSON.stringify(result.data))
            toast.success('Profile Updated Successfully!!!')
            setAdminEditResponse(result)
          } else {
            toast.error('Something Went Wrong!!!')
          }
        } else {
          const result = await updateAdminProfileAPI(adminData, reqHeader)
          console.log(result);
           if (result.status == 200) {
            sessionStorage.setItem("existingUser", JSON.stringify(result.data))
            toast.success('Profile Updated Successfully!!!')
            setAdminEditResponse(result)
          } else {
            toast.error('Something Went Wrong!!!')
          }
        }
      }
    }
  }
  const handleReset=async()=>{
     if (sessionStorage.getItem("token")) {
      const data = JSON.parse(sessionStorage.getItem("existingUser"))
      setAdminData({ username: data?.username, password: data?.password, confirmPassword: data?.password })
      setExistingProfile(data?.profileImg)
      setpreview("")
    }

  }



  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
      const data = JSON.parse(sessionStorage.getItem("existingUser"))
      setAdminData({ username: data?.username, password: data?.password, confirmPassword: data?.password })
      setExistingProfile(data?.profileImg)
    }
  }, [])
  return (
    <>
      <AdminHeader />

      <div className="md:grid grid-cols-5 gap-2">
        <div className="col-span-1">
          <AdminSidebar />
        </div>

        <div className="col-span-4 p-10">
          <h1 className="text-center text-3xl font-bold my-5">
            Settings
          </h1>

          <div className="md:grid grid-cols-2 gap-5 mx-5 items-center">
            <div className="mt-5">
              <p className="text-justify">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Quis vitae, praesentium maxime doloremque omnis accusamus
                itaque dicta culpa animi officia error labore, sed sint
                saepe quos id inventore fuga tempore! Lorem ipsum dolor sit
                amet consectetur adipisicing elit. Quis vitae, praesentium
                maxime doloremque omnis accusamus itaque dicta culpa animi
                officia error labore, sed sint saepe quos id inventore fuga
                tempore!
              </p>

              <p className="text-justify mt-7">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Quis vitae, praesentium maxime doloremque omnis accusamus
                itaque dicta culpa animi officia error labore, sed sint
                saepe quos id inventore fuga tempore! Lorem ipsum dolor sit
                amet consectetur adipisicing elit. Quis vitae, praesentium
                !
              </p>
            </div>
            <div className='rounded bg-blue-100 p-10 flex justify-center items-center flex-col mt-10 md:mt-0'>
              <div>
                {/* Profile Image Upload */}
                <div className="flex justify-center mb-5">
                  <label htmlFor="proimg" className="cursor-pointer">
                    <input onChange={(e) => handleUploadImage(e)} id="proimg" type="file" className="hidden" />
                    {
                      existingProfile == "" ?
                        <img
                          style={{ borderRadius: "50%", width: "120px", height: "120px" }}
                          src={preview ? preview :

                            "https://static.vecteezy.com/system/resources/previews/026/318/398/original/profile-icon-image-suitable-for-mobile-apps-web-apps-and-print-media-vector.jpg"}
                          alt=""
                        />
                        :
                        <img
                          style={{ borderRadius: "50%", width: "120px", height: "120px" }}
                          src={preview ? preview : `${serverURL}//uploadImages/${existingProfile}`}
                          alt=""
                        />

                    }

                  </label>
                </div>

                <div className="mb-3 w-full">
                  <label htmlFor="">Username</label>
                  <input value={adminData?.username} onChange={(e) => setAdminData({ ...adminData, username: e.target.value })}
                    type="text"
                    placeholder="Enter Username"
                    className="p-2 bg-white border border-gray-200 text-black w-full rounded placeholder-gray-600"
                  />
                </div>

                <div className="mb-3 w-full">
                  <label htmlFor="">Password</label>
                  <input value={adminData?.password} onChange={(e) => setAdminData({ ...adminData, password: e.target.value })}
                    type="text"
                    placeholder="Enter Password"
                    className="p-2 bg-white border border-gray-200 text-black w-full rounded placeholder-gray-600"
                  />
                </div>

                <div className="mb-3 w-full">
                  <label htmlFor="">Confirm Password</label>
                  <input value={adminData?.confirmPassword} onChange={(e) => setAdminData({ ...adminData, confirmPassword: e.target.value })}
                    type="text"
                    placeholder="Enter Confirm Password"
                    className="p-2 bg-white border border-gray-200 text-black w-full rounded placeholder-gray-600"
                  />
                </div>
                <div className="my-3 w-full flex justify-evenly">
                  <button type='button' onClick={handleReset} className="bg-orange-600 text-white px-4 py-2 rounded">
                    Reset
                  </button>
                  <button type='button' onClick={handleUpdate} className="bg-green-600 text-white px-4 py-2 rounded">
                    Update
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default AdminSettings