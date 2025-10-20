
import './App.css'
import Footer from './layouts/Footer'
import Navbar from './layouts/Navbar'
import AboutPage from './page/about'
import { Home } from './page/home'
import Post from './page/post'
import { Route, Routes } from 'react-router-dom'
import ProductDetailPage from './page/product/productDetai'
function App() {
  return (
    <div className='bg-gray-100'>
      <Navbar />
      <div className='container mx-auto mt-3'>
        {/* <Home />
        <Post /> */}
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/posts' element={<Post />} />
          <Route path='/about' element={<AboutPage />} />
          <Route path='/product/:id' element={<ProductDetailPage />} />
        </Routes>
      </div>
      <Footer />
    </div>
  )
}

export default App
// Routes là 1 component của react-router-dom dùng để định nghĩa các route trong ứng dụng
// Route là 1 component con của Routes dùng để định nghĩa 1 route cụ thể
// path là đường dẫn của route
// element là component sẽ được render khi đường dẫn khớp với path
// Khi sử dụng Routes và Route, chỉ có component tương ứng với đường dẫn hiện tại mới được render
// Các component khác sẽ không được render, giúp tối ưu hiệu năng ứng dụng

//:id có nghĩa là id là một tham số động trong đường dẫn URL