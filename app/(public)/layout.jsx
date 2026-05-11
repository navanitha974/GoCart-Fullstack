'use client'
import Banner from "@/components/Banner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "@/lib/features/product/productSlice";
import { useUser, useAuth } from "@clerk/nextjs";
import { fetchCart, uploadCart } from "@/lib/features/cart/cartSlice";
import { fetchAddress } from "@/lib/features/address/addressSlice";
import { fetchUserRatings } from "@/lib/features/rating/ratingSlice";

export default function PublicLayout({ children }) {

    const dispatch = useDispatch()
    const {user} = useUser()
    const {getToken} = useAuth()

    const {cartItems} = useSelector((state)=>state.cart)
    const products = useSelector((state)=>state.product.list)
    const productFetchStatus = useSelector(state => state.product.status)
    const fetchAttemptsRef = useRef(0)

    useEffect(()=>{
        // Retry a few times if the product list is empty or a previous request failed.
        if(products.length > 0){
            fetchAttemptsRef.current = 0
            return
        }

        if(productFetchStatus === 'loading'){
            return
        }

        if(fetchAttemptsRef.current >= 3){
            return
        }

        fetchAttemptsRef.current += 1
        if(products.length === 0){
            dispatch(fetchProducts({}))
        }
    },[products.length, productFetchStatus, dispatch])

    useEffect(()=>{
        if(user){
            dispatch(fetchCart({getToken}))
            dispatch(fetchAddress({getToken}))
            dispatch(fetchUserRatings({getToken}))
        }
    },[user])

    useEffect(()=>{
        if(user){
            dispatch(uploadCart({getToken}))
        }
    },[cartItems])




    return (
        <>
            <Banner />
            <Navbar />
            {children}
            <Footer />
        </>
    );
}
