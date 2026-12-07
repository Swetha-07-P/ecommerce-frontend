import React, { useEffect } from 'react'
import { Categories } from '../assets/mockData';
import Heroimage from '../assets/images/Heroimage.png';
import InfoSection from '../components/InfoSection';
import CategorySection from '../components/CategorySection';
import { setProducts } from '../redux/productSlice';
import { useDispatch,useSelector} from 'react-redux';
import { mockData } from '../assets/mockData';
import ProductCard from '../components/ProductCard';
const Home = () => {
    const dispatch=useDispatch()
    const products=useSelector(state=>state.product)
    useEffect(()=>{
        dispatch(setProducts(mockData))
    },[])
  return (
    <div className='bg-white mt-2 px-4 md:px-16 lg:px-24'>
        <div className='container mx-auto py-4 flex flex-col md:flex-row space-x-2'>
            <div className='w-full md:w-3/12'>
                <div className='bg-red-600 text-white text-xs font-bold px-2 py-2.5'>SHOP BY CATEGORIES</div>
                
                <ul className='space-y-4 bg-gray-100 p-3 border'>
                    {Categories.map((category, index)=>(
                        <li key={index} className='flex items-center text-sm font-medium'>
                            <div className='w-2 h-2 border border-red-500 rounded-full mr-2'></div>
                            {category}
                        </li>
                    ))}
                </ul>
            </div>
            <div className='w-full md:w-9/12 mt-8 md:mt-0 h-96 relative'>
                <img src={Heroimage} alt="" className='h-full w-full'/>
                <div className='absolute top-15 left-20'>

                <button className='bg-red-600 px-7 py-2 text-white mt-4 hover:bg-red-700 
                        transform transition-transform duration-200 hover:scale-100'>shop now</button>
                </div>

            </div>
        </div>
            <InfoSection/>
            <CategorySection/>
            <div className='container mx-auto py-12'>
                <h2 className='text-2xl font-bold mb-6 text-center'>top products</h2>
                <div className='grid grip-cols-1 sm:grid-cols-4 lg:grid-cols-5 gap-6 cursor-pointer'>
                    {products.products.slice(0,5).map(((product)=>(
                        <ProductCard product={product}/>

                    )))}
                    
                    
                
                </div>
                
            </div>
        </div>
    
    
  );
};

export default Home