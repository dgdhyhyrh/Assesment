import React, {useState} from 'react'
import axios from 'axios'
import Product from './dashboard'
import { useEffect } from 'react'
const Dashboard = () => {
    const[data,setData] = useState([])
    const url = "https://fakestoreapi.com/products."
    useEffect(()=>{
        const fetchData = async ()=>{
        
            try {
                const responses = await axios.get(url)
                console.log(responses)
            } catch (error) {
               console.error(error) 
            }
        }

 fetchData()
    
},[],)
  return (
    <div className='bg-blue-200 text-shadow-amber-950 text-center text-3xl p-10 text-blue-10'>
products
 
   </div>
  )
}
