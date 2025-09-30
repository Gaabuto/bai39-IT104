import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addProduct, deleteProduct, getAllProduct } from '../store/slices/productSlice'
import axios from 'axios'

export default function ProductManager() {
    const result = useSelector((state: any) => {
        return state.products.products
    })
    const dispatch: any = useDispatch();

    const [name, setName] = useState("");
    const [price, setPrice] = useState(0);
    const [image, setImage] = useState(null);

    const [errors, setErrors] = useState({
        name: "",
        price: "",
        image: "",
    })

    useEffect(() => {
        dispatch(getAllProduct())
    }, [dispatch])

    const handleChangeImage = (e: any) => {
        setImage(e.target.files[0])
    }

    const uploadImage = async (file: any) => {
        const formData = new FormData()
        formData.append("file", file)
        formData.append("upload_preset", import.meta.env.VITE_PROJECT_NAME)

        try {
            const res = await axios.post(
                `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUD_NAME}/image/upload`,
                formData
            )
            return res.data.secure_url
        } catch (err) {
            console.error("error", err)
            return ""
        }
    }

    const handleDelete = async (id: number) => {
        try {
            await dispatch(deleteProduct(id));
            dispatch(getAllProduct());
        } catch (err) {
            console.error("Xóa sản phẩm thất bại", err);
        }
    };

    const handleAddProduct = async () => {
        let errorForm = { name: "", price: "", image: "" };
        let hasError = false

        if (!name.trim()) {
            errorForm.name = "Tên không được để trống"
            hasError = true
        }
        if (price === 0) {
            errorForm.price = "Giá không được để trống"
            hasError = true
        } else if (price <= 0) {
            errorForm.price = "Giá phải lớn hơn 0"
            hasError = true
        }
        if (!image) {
            errorForm.image = "Vui lòng chọn ảnh"
            hasError = true
        }

        setErrors(errorForm)
        if (hasError) return

        try {
            const imageUrl = await uploadImage(image)

            const newProduct = {
                name,
                price,
                imageUrl,
            }

            await dispatch(addProduct(newProduct))
            dispatch(getAllProduct())

            setName("")
            setPrice(0)
            setImage(null)
            setErrors({ name: "", price: "", image: "" })
        } catch (err) {
            console.error("Thêm sản phẩm thất bại", err)
        }
    }

    return (
        <div>
            <h1>Quản lý sản phẩm</h1>
            <input type="text" placeholder='Nhập tên sản phẩm' value={name} onChange={(e) => setName(e.target.value)} />
            <p style={{ color: "red" }}>{errors.name}</p>
            <br />
            <input type="file" onChange={handleChangeImage} />
            <p style={{ color: "red" }}>{errors.image}</p>
            <br />
            <input type="number" placeholder='Giá' value={price} onChange={(e) => setPrice(Number(e.target.value))} />
            <p style={{ color: "red" }}>{errors.price}</p>
            <br />
            <button onClick={handleAddProduct}>Thêm sản phẩm</button>
            <table border={1}>
                <thead>
                    <tr>
                        <th>STT</th>
                        <th>Tên sản phẩm</th>
                        <th>Ảnh</th>
                        <th>Giá</th>
                        <th>Chức năng</th>
                    </tr>
                </thead>
                <tbody>
                    {result.map((item: any, index: any) => {
                        return (
                            <tr key={index}>
                                <td>{item.id}</td>
                                <td>{item.name}</td>
                                <td>
                                    <img src={item.imageUrl} alt="" width="100px" height="100px" />
                                </td>
                                <td>{item.price.toLocaleString()}đ</td>
                                <td>
                                    <button onClick={() => handleDelete(item.id)}>Xóa</button>
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}