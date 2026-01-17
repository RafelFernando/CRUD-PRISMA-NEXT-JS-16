import { NextResponse } from "next/server";
import { PrismaClient } from "@/app/generated/prisma/client";
import { PrismaPg } from '@prisma/adapter-pg';
import type { Product } from "@/app/generated/prisma/client";

const adapter = new PrismaPg({ 
  connectionString: process.env.DATABASE_URL 
});
const prisma = new PrismaClient({ adapter });

export const POST = async (request: Request) => {
    const body: Product = await request.json();
    const product: Product = await prisma.product.create({
        data: {
            title: body.title,
            price: body.price,
            brandId: body.brandId,
        }
    });
    return NextResponse.json(product, {status: 201});
}