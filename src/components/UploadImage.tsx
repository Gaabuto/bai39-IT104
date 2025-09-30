import React, { useState } from 'react'
import axios from 'axios';

export default function UploadImage() {
    const [image, setImage] = useState<string>("");
    const [url, setUrl] = useState<string>("");
    const hanldeChange = (e: any) => {
        console.log(11, e.target.files[0]);
        setImage(e.target.files[0])
    }

    const saveImage = async () => {
        console.log("22", image);
        const formData = new FormData();
        formData.append("file", image);
        formData.append("upload_preset", import.meta.env.VITE_PROJECT_NAME);
        formData.append("cloud_name", import.meta.env.VITE_CLOUD_NAME);
        try {
            const response = await axios.post(`https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUD_NAME}/image/upload`, formData);
            console.log("Kết quả trả về", response);
            setUrl(response.data.url)
        } catch (error) {
            console.log("err", error);

        }
    }

    return (
        <div>
            <h1>Tải ảnh lên cloudinary</h1>
            <input type="file" onChange={hanldeChange} />
            <button onClick={saveImage}>Lưu</button>
            <p>Ảnh sau khi được upload</p>
            <img src={url} alt=""></img>
        </div>
    )
}