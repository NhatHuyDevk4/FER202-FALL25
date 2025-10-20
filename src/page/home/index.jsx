import React from 'react'
import NavBarLayout from '../../layouts/Navbar'
import ProductList from '../../components/ProductList'
import Footer from '../../layouts/Footer'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset } from '../../redux/counterAction'
export const Home = () => {
    const count = useSelector(state => state.count);
    const dispatch = useDispatch();
    return (
        <div>
            <ProductList />

            <div className=''>
                <p>
                    <Link to={'/login'} className='text-blue-600 underline'>
                        Đăng nhập {''}
                    </Link>
                    để sử dụng
                </p>
            </div>

            <div className='px-4 py-5 mt-4 bg-gray-50'>
                <h4>Redux Counter Example</h4>
                <div>
                    Giá trị hiện tại: {count}
                </div>
                <div className='flex flex-row gap-2 mt-2'>
                    <button
                        onClick={() => dispatch(increment())}
                        className='p-2 text-white bg-blue-600 border rounded-lg border-blue-950 hover:bg-blue-700'
                    >
                        Tăng giá trị
                    </button>
                    <button
                        onClick={() => dispatch(decrement())}
                        className='p-2 text-white bg-blue-500 rounded-lg'
                    >
                        Giảm giá trị
                    </button>
                    <button
                        onClick={() => dispatch(reset())}
                        className='p-2 text-white bg-red-500 rounded-lg'
                    >
                        Reset giá trị
                    </button>
                </div>
            </div>
        </div>
    )
}


