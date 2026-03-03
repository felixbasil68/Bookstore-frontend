import React, { useContext, useEffect, useState } from 'react'
import Header from '../../Common/Components/Header'
import { MdVerified } from "react-icons/md";
import { addBookAPI, getAllUserAddedBooksAPI, getUserBoughtBookAPI, removeUserAddedBookAPI } from '../../service/allAPIs';
import { toast } from 'react-toastify';
import EditProfile from '../Components/EditProfile';
import { serverURL } from '../../service/ServerURL';
import { userUpdateContext } from '../../ContextAPI/ContextShare';

function Profile() {
  const [sellBookStatus, setSellBookStatus] = useState(true)
  const [bookStatus, setBookStatus] = useState(false)
  const [purchaseHistory, setPurchaseHistory] = useState(true)


  const [bookDetails, setBookDetails] = useState({
    title: "", author: "", noofpages: "", imageURL: "", price: "", discountPrice: "", abstract: "", publisher: "", language: "", isbn: "", category: "", uploadImages: []
  })
  console.log(bookDetails);

  const [preview, setPreview] = useState("")
  const [previewList, setPreviewList] = useState([])
  const [token, setToken] = useState("")
  const [userBooks, setUserBooks] = useState([])
  const [purchasedBooks, setPurchasedBooks] = useState([])
  const [userName,setUserName]=useState("")
  const [userBio,setBio]=useState("")
  const [userProfileImage,setUserProfileImage]=useState("")

  const {userEditResponse} =useContext(userUpdateContext)


  // book image upload
  const handleUploadBookImage = (e) => {
    console.log(e.target.files)
    const fileArray = [...bookDetails.uploadImages]
    fileArray.push(e.target.files[0])
    setBookDetails({ ...bookDetails, uploadImages: fileArray })

    const url = URL.createObjectURL(e.target.files[0])
    console.log(url);
    setPreview(url)

    const bookImageArray = previewList
    bookImageArray.push(url)
    setPreviewList(bookImageArray)
  }
  console.log(previewList);

  // form reset
  const handleRest = () => {
    setBookDetails({ title: "", author: "", noofpages: "", imageURL: "", price: "", discountPrice: "", abstract: "", publisher: "", language: "", isbn: "", category: "", uploadImages: [] })
    setPreview("")
    setPreviewList([])
  }

  // add Book secction
  const handleAddBook = async () => {
    const { title, author, noofpages, imageURL, price, discountPrice, abstract, publisher, language, isbn, category, uploadImages } = bookDetails
    if (!title || !author || !noofpages || !imageURL || !price || !discountPrice || !abstract || !publisher || !language || !isbn || !category || uploadImages.length == 0) {
      alert(`fill the details Completely`)

    } else {
      // reqHeader-token passing as head
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }
      // reqBody-data featching
      const reqBody = new FormData()

      for (let key in bookDetails) {
        if (key != "uploadImages") {
          reqBody.append(key, bookDetails[key])
        } else {
          bookDetails.uploadImages.forEach(img => {
            reqBody.append("uploadImages", img)
          })
        }
      }

      try {
        const result = await addBookAPI(reqBody, reqHeader)
        console.log(result);
        if (result.status == 200) {
          toast.success(`Book added`)
          handleRest()

        } else if (result.status == 401) {
          toast.warning(result.response.data)
        } else {
          toast.error(`somthing went wrong`)
        }

      } catch (error) {
        console.log(error);
      }
    }
  }
  console.log(token);

  // get all user added book
  const getAllUserAddedBooks = async () => {

    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    try {
      const result = await getAllUserAddedBooksAPI(reqHeader)
      console.log(result);
      if (result.status == 200) {
        setUserBooks(result.data)
      }


    } catch (error) {
      console.log(error);


    }
  }

  // remove user added book
  const removeBook = async (id) => {
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    try {
      const result = await removeUserAddedBookAPI(id, reqHeader)
      console.log(result)
      if (result.status == 200) {
        toast.success(`Book deleted`)
        getAllUserAddedBooks()
      } else {
        toast.error(`something went wrong!!! `)
      }

    } catch (error) {
      console.log(error);

    }

  }
  // get user brought book
  const getUserBoughtBook = async () => {

    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }

    try {
      const result = await getUserBoughtBookAPI(reqHeader)
      console.log(result);
      if (result.status == 200) {
        setPurchasedBooks(result.data)
      }



    } catch (error) {
      console.log(error);


    }
  }
  console.log(purchasedBooks);





  // for token
  useEffect(() => {

    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
    }
    getAllUserAddedBooks()
    getUserBoughtBook()

  }, [bookStatus, purchaseHistory])

  // 
  useEffect(()=>{
    if(sessionStorage.getItem("token")){
     const user = JSON.parse(sessionStorage.getItem("existingUser"))
     setUserName(user?.username)
     setBio(user?.bio)
     setUserProfileImage(user?.profileImg)
    }

  },[userEditResponse])


  return (
    <>
      <Header />

      <div className="bg-black w-full h-40 sm:h-52"></div>

      <div className="flex justify-center sm:justify-start px-4 sm:px-16 -mt-20">
        <div className="bg-white p-2 rounded-full w-40 h-40 sm:w-56 sm:h-56 shadow-lg">
          <img
            className="w-full h-full rounded-full object-cover"
            src={userProfileImage == ""?
              "https://img.freepik.com/premium-vector/man-avatar-profile-picture-isolated-background-avatar-profile-picture-man_1293239-4861.jpg"
              :
              `${serverURL}/uploadImages/${userProfileImage}`
            
            }
            alt=""
          />
        </div>
      </div>

      {/* Name & Edit Button */}
      <div className="flex flex-col sm:flex-row justify-between px-4 sm:px-16 mt-6">
        <div className="flex items-center justify-center sm:justify-start">
          <h1 className="font-bold text-2xl sm:text-3xl">{userName}</h1>
          <MdVerified className="text-blue-500 ms-2 text-xl sm:text-2xl" />
        </div>

        <div className="flex justify-center sm:justify-end mt-3 sm:mt-0">
           <EditProfile /> 
        </div>
      </div>

      {/* Description */}
      <p className="px-4 sm:px-16 my-5 text-justify">
       {userBio}
      </p>

      {/* tab section */}
      <div className='flex justify-center items-center my-8 font-medium text-lg gap-2'>
        <p onClick={() => { setSellBookStatus(true); setBookStatus(false); setPurchaseHistory(false); }} className={sellBookStatus ? 'text-blue-500 p-4 border-gray-200 border rounded cursor-pointer' : 'p-4 border-b border-gray-200 cursor-pointer'}>Sell Book</p>

        <p onClick={() => { setBookStatus(true); setPurchaseHistory(false); setSellBookStatus(false); }} className={bookStatus ? 'text-blue-500 p-4 border-gray-200 border rounded cursor-pointer' : 'p-4 border-b border-gray-200 cursor-pointer'}>Book Status</p>

        <p onClick={() => { setPurchaseHistory(true); setSellBookStatus(false); setBookStatus(false); }} className={purchaseHistory ? 'text-blue-500 p-4 border-gray-200 border rounded cursor-pointer' : 'p-4 border-b border-gray-200 cursor-pointer'}>Purchase History</p>
      </div>

      {/* sell book */}
      {sellBookStatus &&
        <div>
          <div className='p-10 my-20 mx-5 bg-gray-200'>
            <h1 className='text-center text-3xl font-medium'>Book Details</h1>
            <div className='md:grid grid-cols-2 mt-10 w-full'>
              <div className='px-3'>
                <div className='mb-3'>
                  <input type='text' value={bookDetails.title} onChange={(e) => setBookDetails({ ...bookDetails, title: e.target.value })} placeholder='Title' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                </div>

                <div className='mb-3'>
                  <input type='text' value={bookDetails.author} onChange={(e) => setBookDetails({ ...bookDetails, author: e.target.value })} placeholder='Author' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                </div>

                <div className='mb-3'>
                  <input type='text' value={bookDetails.noofpages} onChange={(e) => setBookDetails({ ...bookDetails, noofpages: e.target.value })} placeholder='No:of Pages' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                </div>

                <div className='mb-3'>
                  <input type='text' value={bookDetails.imageURL} onChange={(e) => setBookDetails({ ...bookDetails, imageURL: e.target.value })} placeholder='Image URL' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                </div>

                <div className='mb-3'>
                  <input type='text' value={bookDetails.price} onChange={(e) => setBookDetails({ ...bookDetails, price: e.target.value })} placeholder='Price' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                </div>

                <div className='mb-3'>
                  <input type='text' value={bookDetails.discountPrice} onChange={(e) => setBookDetails({ ...bookDetails, discountPrice: e.target.value })} placeholder='Discount Price' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                </div>

                <div className='mb-3'>
                  <textarea type='text' value={bookDetails.abstract} onChange={(e) => setBookDetails({ ...bookDetails, abstract: e.target.value })} placeholder='Abstract' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                </div>
              </div>

              <div className='px-3'>
                <div className='mb-3'>
                  <input type='text' value={bookDetails.publisher} onChange={(e) => setBookDetails({ ...bookDetails, publisher: e.target.value })} placeholder='Publisher' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                </div>

                <div className='mb-3'>
                  <input type='text' value={bookDetails.language} onChange={(e) => setBookDetails({ ...bookDetails, language: e.target.value })} placeholder='Language' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                </div>
                <div className='mb-3'>
                  <input type='text' value={bookDetails.isbn} onChange={(e) => setBookDetails({ ...bookDetails, isbn: e.target.value })} placeholder='ISBN' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                </div>

                <div className='mb-3'>
                  <input type='text' value={bookDetails.category} onChange={(e) => setBookDetails({ ...bookDetails, category: e.target.value })} placeholder='Category' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
                </div>

                <div className='mb-3 flex justify-center items-center mt-10'>
                  {!preview ?
                    <label htmlFor="bookImage">
                      <input onChange={(e) => handleUploadBookImage(e)} type="file" id="bookImage" className="hidden" />
                      <img width={"200px"} height={"200px"} src="https://cdn.pixabay.com/photo/2016/01/03/00/43/upload-1118929_1280.png" alt="" />
                    </label>
                    :
                    <img width={"200px"} height={"150px"} src={preview} alt="" />
                  }
                </div>

                {preview &&
                  <div className="flex justify-center items-center gap-2">
                    {
                      previewList.map((imgUrl, index) => (
                        <img key={index} width={"70px"} height={"70px"} src={imgUrl} alt="" />
                      ))
                    }

                    {previewList.length < 3 &&
                      <label htmlFor="bookImage">
                        <input onChange={(e) => handleUploadBookImage(e)} type="file" id="bookImage" className="hidden" />
                        <img width={"70px"} height={"70px"} src="https://cdn.pixabay.com/photo/2016/01/03/00/43/upload-1118929_1280.png" alt="" />
                      </label>
                    }
                  </div>
                }
              </div>

              <div className='p-3 w-full flex md:justify-end justify-center mt-8'>
                <button onClick={handleRest} type='button' className='py-2 px-3 rounded bg-orange-600 text-white hover:bg-white hover:border hover:text-black'>
                  Reset
                </button>

                <button onClick={handleAddBook} type='button' className='py-2 px-3 rounded bg-green-600 text-white hover:bg-white hover:border hover:text-black ms-4'>
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      }

      {/* Book Status */}
      {
        bookStatus &&
        <div>
          <div className='p-4 sm:p-10 my-10 shadow rounded'>
            {
              userBooks?.length > 0 ?
                userBooks.map((book, index) => (
                  <div key={index} className='bg-gray-200 p-4 sm:p-8 rounded mt-4'>
                    <div className='grid md:grid-cols-[3fr_1fr] gap-6'>
                      <div className='px-2'>
                        <h1 className='text-xl sm:text-2xl'>{book.title}</h1>
                        <h2>{book.author}</h2>
                        <h3 className='text-blue-600'>₹ {book.price}</h3>

                        <p className='text-justify mt-2'>
                          {book.abstract}
                        </p>

                        <div className='flex gap-4 mt-5 flex-wrap'>
                          {/* Book status stamps - you can conditionally show these based on book status */}
                          {book.status === 'pending' &&
                            <img src='https://tse4.mm.bing.net/th/id/OIP.eyAoOrzSXccSqjiEtC3BPAHaE8?rs=1&pid=ImgDetMain&o=7&rm=3' className='w-18 h-14' alt="Pending" />
                          }
                          {book.status === 'approved' &&
                            <img src='https://juststickers.in/wp-content/uploads/2017/08/seal-of-approval.png' className='w-14 h-14' alt="Approved" />
                          }
                          {book.status === 'sold' &&
                            <img src='https://cdn-icons-png.flaticon.com/512/6188/6188726.png' className='w-14 h-14' alt="Sold" />
                          }
                        </div>
                      </div>

                      <div className='px-2 flex flex-col justify-center items-center'>
                        <img
                          src={book.imageURL || 'https://i.pinimg.com/originals/95/51/c2/9551c265f05da113b9534ae26de3aeef.jpg'}
                          className='w-52 h-76 object-cover rounded'
                          alt={book.title}
                        />

                        <div className='flex justify-end mt-4'>
                          <button
                            type='button'
                            onClick={() => removeBook(book?._id)}
                            className='p-2 rounded bg-red-600 text-white hover:bg-gray-200 hover:text-red-600 hover:border hover:border-red-600'
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
                :
                <div className='flex flex-col justify-center items-center mt-10'>
                  <img src='https://i.pinimg.com/originals/b4/13/34/b41334a036d6796c281a6e5cbb36e4b5.gif' className='w-40 h-40' alt="No books" />
                  <p className='text-red-600 text-xl sm:text-2xl'>No Book Added Yet</p>
                </div>
            }
          </div>
        </div>
      }

      {/* Purchase History */}
      {
        purchaseHistory &&
        <div>
          <div className='p-4 sm:p-10 my-10 shadow rounded'>
            {
              purchasedBooks?.length > 0 ?
                purchasedBooks.map((book, index) => (
                  <div key={index} className='bg-gray-200 p-4 sm:p-8 rounded mt-4'>
                    <div className='grid md:grid-cols-[3fr_1fr] gap-6'>
                      <div className='px-2'>
                        <h1 className='text-xl sm:text-2xl'>{book?.title}</h1>
                        <h2>{book?.author}</h2>
                        <h3 className='text-blue-600'>₹{book?.price}</h3>

                        <p className='text-justify mt-2'>
                          {book?.abstract}
                        </p>
                      </div>

                      <div className='px-2 flex flex-col justify-center items-center'>
                        <img
                          src={book?.imageURL || 'https://via.placeholder.com/200'}
                          className='w-52 h-76 object-cover rounded'
                          alt={book?.title || "Book cover"}
                        />
                      </div>
                    </div>
                  </div>
                ))
                :
                <div className='flex flex-col justify-center items-center mt-10'>
                  <img
                    src='https://i.pinimg.com/originals/b4/13/34/b41334a036d6796c281a6e5cbb36e4b5.gif'
                    className='w-40 h-40'
                    alt="No purchases"
                  />
                  <p className='text-red-600 text-xl sm:text-2xl'>No Book Purchased Yet</p>
                </div>
            }
          </div>
        </div>
      }
    </>
  )
}

export default Profile