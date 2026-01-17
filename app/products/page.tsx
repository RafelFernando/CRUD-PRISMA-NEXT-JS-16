import { PrismaClient } from '@/app/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import AddProduct from './AddProduct';
import UpdateProduct from './UpdateProduct';
import DeleteProduct from './DeleteProduct';

const adapter = new PrismaPg({ 
  connectionString: process.env.DATABASE_URL 
});
const prisma = new PrismaClient({ adapter });

const getProducts = async () => {
    const res = await prisma.product.findMany({
        select: {
            id: true,
            title: true,
            price: true,
            brandId: true,
            brand: true,
        }
    });
    return res;
}

const getBrands = async () => {
    const res = await prisma.brand.findMany();
    return res;
}

export default async function Product () {
    const [products, brands] = await Promise.all([
        getProducts(), 
        getBrands()
    ]);

    return (
        <div>
            <div className="mb-2">
                <AddProduct brands={brands}/>
            </div>

            <table className="table w-full">
                <thead>
                    <tr>
                        <th>No</th>
                        <th>PRODUCT NAME</th>
                        <th>PRICE</th>
                        <th>BRAND</th>
                        <th className="text-center">ACTION</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((product, index) => (
                        <tr key={product.id}>
                            <td>{index + 1}</td>
                            <td>{product.title}</td>
                            <td>{product.price}</td>
                            <td>{product.brand.name}</td>
                            <td>
                                <UpdateProduct brands={brands} product={product}/>
                                <DeleteProduct product={product}/>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}