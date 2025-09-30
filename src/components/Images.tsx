import axios from 'axios';
import React, { useState } from 'react'

export default function Images() {
    const [images, setImages] = useState<File[]>([]);
    const [urls, setUrls] = useState<string[]>([]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const fileList = e.target.files;
            const files: File[] = [];

            for (let i = 0; i < fileList.length; i++) {
                files.push(fileList[i]);
            }

            setImages(files);
        }
    }

    const handleSave = async () => {
        const newUrls: string[] = [];

        try {
            for (let i = 0; i < images.length; i++) {
                const formData = new FormData();
                formData.append("file", images[i]);
                formData.append("upload_preset", import.meta.env.VITE_PROJECT_NAME);
                formData.append("cloud_name", import.meta.env.VITE_CLOUD_NAME);
                const res = await axios.post(`https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUD_NAME}/image/upload`, formData);

                newUrls.push(res.data.secure_url);
            }

            setUrls(newUrls);
        } catch (error) {
            console.error("error", error);
        }
    }
    return (
        <div>
            <input type="file" onChange={handleChange} multiple />
            <button onClick={handleSave}>Lưu</button>
            <p>Ảnh sau khi được upload</p>
            <div>
                {urls.map((itemUrl, index) => (
                    <img
                        key={index}
                        src={itemUrl}
                        alt=''
                        width="200px"
                    />
                ))}
            </div>
        </div>
    )
}