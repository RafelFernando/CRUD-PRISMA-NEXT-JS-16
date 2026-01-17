'use client';
import { useState, SyntheticEvent } from "react";
import type { Brand } from "@/app/generated/prisma/client";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function AddProduct({ brands }: { brands: Brand[] }) {
    const [isOpen, setIsOpen] = useState(false);
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');
    const [brand, setBrand] = useState('');
    const router = useRouter();

    const handleModal = () => {
        setIsOpen(!isOpen);
    }

    const handleSubmit = async (e: SyntheticEvent) => {
        e.preventDefault();
        await axios.post('/api/products', {
            title: title,
            price: Number(price),
            brandId: Number(brand),
        });
        setTitle('');
        setPrice('');
        setBrand('');
        router.refresh();
        setIsOpen(false);
    }

    return (
        <div>
            <button className="btn btn-primary" onClick={handleModal}>Add Product</button>
            <div className={isOpen ? 'modal modal-open' : 'modal'}>
                <div className="modal-box">
                    <h3 className="font-bold text-lg">Add Product</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="form-control w-full flex flex-col">
                            <label className="label font-bold">Product Name</label>
                            <input
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                type="text"
                                placeholder="Product Name"
                                className="input input-bordered w-full"
                            />
                        </div>
                        <div className="form-control w-full flex flex-col">
                            <label className="label font-bold">Price</label>
                            <input
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                type="text"
                                placeholder="Price"
                                className="input input-bordered w-full"
                            />
                        </div>
                        <div className="form-control w-full flex flex-col">
                            <label className="label font-bold">Brand</label>
                            <select
                                value={brand}
                                onChange={(e) => setBrand(e.target.value)}
                                className="select select-bordered w-full"
                            >
                                <option value="" disabled>
                                    Select Brand
                                </option>

                                {brands.map((brand) => (
                                    <option value={brand.id} key={brand.id}>
                                        {brand.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="modal-action">
                            <button type="button" className="btn" onClick={handleModal}>Close</button>
                            <button type="submit" className="btn btn-primary">Save</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}