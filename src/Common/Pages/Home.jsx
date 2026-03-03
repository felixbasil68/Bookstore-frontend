import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import { IoSearchOutline } from "react-icons/io5";
import { getHomeBooksAPI, loginAPI } from '../../service/allAPIs';




function Home() {
  const [homeBooks, setHomeBooks] = useState([])

  const getHomeBooks = async () => {

    try {
      const result = await getHomeBooksAPI()
      console.log(result);
      setHomeBooks(result.data)

    } catch (error) {
      console.log(error);

    }
  }
  console.log(homeBooks);

  useEffect(() => {
    getHomeBooks()
  }, [])




  return (
    <>

      <Header />
      {/* landing */}
      <div
        style={{ height: "500px" }}
        className='flex flex-col justify-center items-center bg-[url(https://wallpaperaccess.com/full/922681.jpg)] bg-cover bg-center text-white'
      >
        <div
          style={{ height: "500px", backgroundColor: "rgba(0,0,0,0.5)" }}
          className='w-full flex flex-col justify-center items-center'
        >
          <h1 className='text-5xl font-bold'>Wonderful Gifts</h1>
          <p>Give your family and friends a book</p>

          <div className='mt-9'>
            <input
              type="text"
              placeholder='Search Book'
              className='bg-white p-2 rounded-3xl placeholder-gray-500 w-100 text-black'
            />
            <IoSearchOutline
              className='text-gray-500'
              style={{ marginLeft: "360", marginTop: "-28px" }}
            />
          </div>
        </div>
      </div>
      {/* New Arrivals */}

      <section className='md:px-40 p-5 my-5 flex flex-col justify-center items-center'>
        <h1 className='text-2xl font-bold'>NEW ARRIVALS</h1>
        <p className=''>Explore Our Latest collection</p>

        <div className='md:grid grid-cols-4 w-full my-10'>
          {
            homeBooks?.map((book,index) => (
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
                  <p className='text-red-700 font-bold'>{book?.discountPrice}</p>
                </div>
              </div>

            ))




          }


        </div>
      </section>

      <div className="flex justify-center my-10">
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded">
          Explore more
        </button>
      </div>

      {/* Featured Authors */}
      <section className="md:px-40 px-5 py-16">
        <div className="md:grid md:grid-cols-2 gap-10 items-center">

          {/* Left Content */}
          <div>
            <h3 className="text-xl font-semibold npm run dev
            text-gray-600">
              FEATURED AUTHORS
            </h3>
            <h2 className="text-2xl font-semibold mt-2">
              Captivates with every word
            </h2>

            <p className="text-gray-600 mt-6 leading-relaxed">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Exercitationem
              recusandae ut neque enim maiores cum, modi id beatae velit atque aperiam
              explicabo aut perspiciatis quia! Suscipit iusto dolores enim maxime.
              Explicabo dolorem, doloribus cum, facilis eligendi iste reiciendis, ipsum
              consequuntur perferendis nulla corrupti officia. Beatae, at debitis totam
              eaque explicabo dolores ab assumenda commodi velit ex. Asperiores ea
              veritatis commodi!
            </p>

            <p className="text-gray-600 mt-5 leading-relaxed">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Exercitationem
              recusandae ut neque enim maiores cum, modi id beatae velit atque aperiam
              explicabo aut perspiciatis quia! Suscipit iusto dolores enim maxime.
              Explicabo dolorem, doloribus cum, facilis eligendi iste reiciendis, ipsum
              consequuntur perferendis nulla corrupti officia. Beatae, at debitis totam
              eaque explicabo dolores ab assumenda commodi velit ex. Asperiores ea
              veritatis commodi!
            </p>
          </div>

          {/* Right Image */}
          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1603415526960-f7e0328c63b1"
              alt="Author"
              className="rounded shadow-lg w-full max-w-md"
            />
          </div>

        </div>
      </section>

      {/* Testimonials Title */}

      <section className="w-full bg-white py-20 px-4 text-center">
        <p className="text-sm tracking-widest text-gray-500 font-semibold">
          TESTIMONIALS
        </p>
        <h2 className="text-3xl font-semibold mt-2 mb-10">
          See What Others Are Saying
        </h2>


        <div className="flex flex-col items-center max-w-4xl mx-auto">
          <img
            src="https://images.unsplash.com/photo-1607746882042-944635dfe10e"
            alt="testimonial"
            className="w-28 h-28 rounded-full object-cover mb-4"
          />
          <h4 className="font-semibold mb-4">Treesa Joseph</h4>
          <p className="text text-lg">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque sit
            aspernatur, quo nemo dignissimos obcaecati, libero ipsa rem nulla
            harum magnam quae recusandae dolorem necessitatibus totam ipsum ab
            aut debitis! Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Cumque sit aspernatur, quo nemo dignissimos obcaecati, libero ipsa rem
            nulla harum magnam quae recusandae dolorem necessitatibus totam ipsum
            ab aut debitis!
          </p>
        </div>
      </section>








    </>
  )
}

export default Home