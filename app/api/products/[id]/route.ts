import { NextResponse } from "next/server";
import { PrismaClient } from "@/app/generated/prisma/client";
import { PrismaPg } from '@prisma/adapter-pg';
import type { Product } from "@/app/generated/prisma/client";

const adapter = new PrismaPg({ 
  connectionString: process.env.DATABASE_URL 
});
const prisma = new PrismaClient({ adapter });

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  if (!id) {
    return NextResponse.json(
      { message: "Product ID is required" },
      { status: 400 }
    );
  }

  const product = await prisma.product.delete({
    where: {
      id: Number(id),
    },
  });

  return NextResponse.json(product, { status: 200 });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const body: Product = await request.json();
  const { id } = await context.params;

  if (!id) {
    return NextResponse.json(
      { message: "Product ID is required" },
      { status: 400 }
    );
  }

  const product = await prisma.product.update({
    where: {
      id: Number(id),
    },
    data: {
      title: body.title,
      price: body.price,
      brandId: body.brandId,
    },
  });

  return NextResponse.json(product, { status: 200 });
}
