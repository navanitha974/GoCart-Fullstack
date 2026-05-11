import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(request){
    try {
        let products = await prisma.product.findMany({
            where: {inStock: true },
            include: {
                rating: {
                    select: {
                        createdAt: true, rating: true, review: true,
                        user: {select: {name: true, image: true}}
                    }
                },
                store: {
                    select: {
                        id: true, name: true, username: true,
                        logo: true, isActive: true, email: true, contact: true
                    }
                },
            },
            orderBy: {createdAt: 'desc'}
        })

        // remove products with store isActive false
        products = products.filter(product => product.store.isActive)

        const response = NextResponse.json({products})
        // Cache for 60s in browser, serve stale for up to 5 min while revalidating
        response.headers.set('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300')
        return response
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "An internal server error occurred." }, { status: 500 });
    }
}