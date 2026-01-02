import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from '../pages/Home/HomePage'
import Website from '../layouts/Website'
import ErrorPage from '../components/ErrorPage/ErrorPage'
import Aboutus from '../pages/Aboutus/Aboutus'
import Price from '../pages/price/Price'
import Products from '../pages/products/Products'
import OneProduct from '../pages/products/OneProduct'

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Website />}>
                    <Route path='*' element={<ErrorPage />} />
                    <Route index element={<HomePage />} />

                    <Route path='about-us' element={<Aboutus /> } />
                    <Route path='pricing' element={<Price /> } />
                    <Route path='products' element={<Products /> } />
                    <Route path='product-view/:id' element={<OneProduct /> } />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default App