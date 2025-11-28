import React from 'react'
import{useForm} from 'react-hook-form'
import{useNavigate}from 'react-router-dom'

const AddProduct = () => {

    const {register,handleSubmit,rest} =useForm()
    const navigate = useNavigate()

    const onSubmit = async(data) =>{
        console.log(data)
        const response = await fetch("https://fakestoreapi.com/products.",{
          method:"POST",
          headers:{
            "content-Type":"application/json"

          },
          body:JSON.stringify(data)
        })
        if(!response.ok){
          throw new ERROR("failed to add product")
        } 


        alert('product Added!')
        reset()
        navigate('/dashboards')//go to products page on client side
    }

  return (
    <div className='flex justify-center items-center min-h-screen bg-gray-100'>
        <form className=' bg-white p-6 rounded-1g shadow-amber-100 space-x-4'onSubmit={handleSubmit(onSubmit)}>Add Product
            <h2 className='text-xlfont-semibold text-center'>

            </h2>
            <input 
      placeholder='enter product Name'
      className='w-full border p-2 rounded'
      { ...register("name") }
      />
      <input 
      placeholder='enter product image'
      className='w-full border p-2 rounded'
      { ...register("image")}
      />
     <input 
      placeholder='enter product price'
      className='w-full border p-2 rounded'
      { ...register("price")}
      />

      <textarea
      placeholder='enter product category'
      className='w-full border p-2 rounded'
      { ...register("description")}
      />
      <button className='w-full bg-blue-900 hover:bg-fuchsia-300 text-white py-2 rounded'>Add product </button>
      

        </form>
      
    </div>
  )
}

export default AddProduct
