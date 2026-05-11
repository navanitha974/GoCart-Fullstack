'use client'
import { assets } from "@/assets/assets"
import { useAuth } from "@clerk/nextjs"
import axios from "axios"
import Image from "next/image"
import { useEffect, useState } from "react"
import { toast } from "react-hot-toast"

export default function StoreAddProduct() {

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '₹'
    const categories = ['Electronics', 'Clothing', 'Home & Kitchen', 'Beauty & Health', 'Toys & Games', 'Sports & Outdoors', 'Books & Media', 'Food & Drink', 'Hobbies & Crafts', 'Others']

    const [images, setImages] = useState({ 1: null, 2: null, 3: null, 4: null })
    const [productInfo, setProductInfo] = useState({
        name: "",
        description: "",
        mrp: 0,
        price: 0,
        category: "",
    })
    const [loading, setLoading] = useState(false)
    const [aiUsed, setAiUsed] = useState(false)
    const [libraryImages, setLibraryImages] = useState([])
    const [selectedLibraryImages, setSelectedLibraryImages] = useState([])
    const [libraryLoading, setLibraryLoading] = useState(false)

    const { getToken } = useAuth()

    const fetchLibraryImages = async () => {
        try {
            setLibraryLoading(true)
            const token = await getToken()
            const { data } = await axios.get('/api/imagekit/library?limit=24', {
                headers: { Authorization: `Bearer ${token}` }
            })
            setLibraryImages(data.images || [])
        } catch (error) {
            toast.error(error?.response?.data?.error || error.message)
        } finally {
            setLibraryLoading(false)
        }
    }

    useEffect(() => {
        fetchLibraryImages()
    }, [])

    const onChangeHandler = (e) => {
        setProductInfo({ ...productInfo, [e.target.name]: e.target.value })
    }

    const handleImageUpload = async (key, file) => {
        setImages(prev => ({ ...prev, [key]: file }))

        if (key === "1" && file && !aiUsed) {
            const reader = new FileReader()
            reader.readAsDataURL(file)
            reader.onloadend = async () => {
                const base64String = reader.result.split(",")[1]
                const mimeType = file.type
                const token = await getToken()

                try {
                    await toast.promise(
                        axios.post(
                            "/api/store/ai",
                            { base64Image: base64String, mimeType },
                            { headers: { Authorization: `Bearer ${token}` } }
                        ),
                        {
                            loading: "Analyzing image with AI...",
                            success: (res) => {
                                console.log(res);
                                
                                const data = res.data
                                if (data.name && data.description) {
                                    setProductInfo(prev => ({
                                        ...prev,
                                        name: data.name,
                                        description: data.description
                                    }))
                                    setAiUsed(true)
                                    return "AI filled product info 🎉"
                                }
                                return "AI could not analyze the image"
                            },
                            error: (err) =>
                                err?.response?.data?.error || err.message
                        }
                    )
                } catch (error) {
                    console.error(error)
                }
            }
        }
    }

    const onSubmitHandler = async (e) => {
        e.preventDefault()
        try {
            if (!images[1] && !images[2] && !images[3] && !images[4]) {
                if (selectedLibraryImages.length < 1) {
                    return toast.error('Please upload at least one image or choose one from the library')
                }
            }
            setLoading(true)

            const formData = new FormData()
            formData.append('name', productInfo.name)
            formData.append('description', productInfo.description)
            formData.append('mrp', productInfo.mrp)
            formData.append('price', productInfo.price)
            formData.append('category', productInfo.category)

            Object.keys(images).forEach((key) => {
                images[key] && formData.append('images', images[key])
            })
            formData.append('libraryImages', JSON.stringify(selectedLibraryImages))

            const token = await getToken()
            const { data } = await axios.post('/api/store/product', formData, { headers: { Authorization: `Bearer ${token}` } })
            toast.success(data.message)

            setProductInfo({ name: "", description: "", mrp: 0, price: 0, category: "" })
            setImages({ 1: null, 2: null, 3: null, 4: null })
            setAiUsed(false)
            setSelectedLibraryImages([])
        } catch (error) {
            toast.error(error?.response?.data?.error || error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={e => toast.promise(onSubmitHandler(e), { loading: "Adding Product..." })} className="text-slate-500 mb-28">
            <h1 className="text-2xl">Add New <span className="text-slate-800 font-medium">Products</span></h1>
            <p className="mt-7">Product Images</p>

            <div className="flex gap-3 mt-4">
                {Object.keys(images).map((key) => (
                    <label key={key} htmlFor={`images${key}`}>
                        <Image
                            width={300}
                            height={300}
                            className='h-15 w-auto border border-slate-200 rounded cursor-pointer'
                            src={images[key] ? URL.createObjectURL(images[key]) : assets.upload_area}
                            alt=""
                        />
                        <input
                            type="file"
                            accept='image/*'
                            id={`images${key}`}
                            onChange={e => handleImageUpload(key, e.target.files[0])}
                            hidden
                        />
                    </label>
                ))}
            </div>

            <div className="mt-8">
                <div className="flex items-center justify-between gap-3">
                    <p>Or pick from your ImageKit library</p>
                    <button
                        type="button"
                        onClick={fetchLibraryImages}
                        className="text-sm text-slate-600 hover:text-slate-900"
                    >
                        Refresh library
                    </button>
                </div>

                {libraryLoading ? (
                    <p className="mt-3 text-sm text-slate-400">Loading library images...</p>
                ) : libraryImages.length > 0 ? (
                    <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-w-4xl">
                        {libraryImages.map((image) => {
                            const selected = selectedLibraryImages.includes(image.url)
                            return (
                                <button
                                    key={image.fileId}
                                    type="button"
                                    onClick={() => {
                                        setSelectedLibraryImages((prev) =>
                                            prev.includes(image.url)
                                                ? prev.filter((url) => url !== image.url)
                                                : prev.length >= 4
                                                    ? (toast.error('You can select up to 4 library images'), prev)
                                                    : [...prev, image.url]
                                        )
                                    }}
                                    className={`group relative overflow-hidden rounded-lg border ${selected ? 'border-slate-900 ring-2 ring-slate-800' : 'border-slate-200'} bg-white text-left`}
                                >
                                    <img
                                        src={image.thumbnail || image.url}
                                        alt={image.name}
                                        className="h-28 w-full object-cover"
                                    />
                                    <div className="absolute inset-x-0 bottom-0 bg-black/55 px-2 py-1 text-[11px] text-white opacity-0 transition-opacity group-hover:opacity-100">
                                        {selected ? 'Selected' : 'Click to use'}
                                    </div>
                                </button>
                            )
                        })}
                    </div>
                ) : (
                    <p className="mt-3 text-sm text-slate-400">No images found in the library folder.</p>
                )}

                {selectedLibraryImages.length > 0 && (
                    <p className="mt-3 text-sm text-slate-500">
                        Selected {selectedLibraryImages.length} library image{selectedLibraryImages.length > 1 ? 's' : ''}.
                    </p>
                )}
            </div>

            <label className="flex flex-col gap-2 my-6 ">
                Name
                <input type="text" name="name" onChange={onChangeHandler} value={productInfo.name} placeholder="Enter product name" className="w-full max-w-sm p-2 px-4 outline-none border border-slate-200 rounded" required />
            </label>

            <label className="flex flex-col gap-2 my-6 ">
                Description
                <textarea name="description" onChange={onChangeHandler} value={productInfo.description} placeholder="Enter product description" rows={5} className="w-full max-w-sm p-2 px-4 outline-none border border-slate-200 rounded resize-none" required />
            </label>

            <div className="flex gap-5">
                <label className="flex flex-col gap-2 ">
                    Actual Price ({currency})
                    <input type="number" name="mrp" onChange={onChangeHandler} value={productInfo.mrp} placeholder="0" className="w-full max-w-45 p-2 px-4 outline-none border border-slate-200 rounded" required />
                </label>
                <label className="flex flex-col gap-2 ">
                    Offer Price ({currency})
                    <input type="number" name="price" onChange={onChangeHandler} value={productInfo.price} placeholder="0" className="w-full max-w-45 p-2 px-4 outline-none border border-slate-200 rounded" required />
                </label>
            </div>

            <select onChange={e => setProductInfo({ ...productInfo, category: e.target.value })} value={productInfo.category} className="w-full max-w-sm p-2 px-4 my-6 outline-none border border-slate-200 rounded" required>
                <option value="">Select a category</option>
                {categories.map((category) => (
                    <option key={category} value={category}>{category}</option>
                ))}
            </select>

            <br />

            <button disabled={loading} className="bg-slate-800 text-white px-6 mt-7 py-2 hover:bg-slate-900 rounded transition">Add Product</button>
        </form>
    )
}
