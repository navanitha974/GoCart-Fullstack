import imagekit from "@/configs/imageKit";
import authSeller from "@/middlewares/authSeller";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function GET(request) {
    try {
        const { userId } = getAuth(request);
        const storeId = await authSeller(userId);

        if (!storeId) {
            return NextResponse.json({ error: "not authorized" }, { status: 401 });
        }

        const url = new URL(request.url);
        const folder = url.searchParams.get("folder") || "";
        const limit = Number(url.searchParams.get("limit") || 24);
        const skip = Number(url.searchParams.get("skip") || 0);
        
        // If folder is provided, use it; otherwise default to root
        let path = "/";
        if (folder) {
            path = folder.startsWith("/") ? folder : `/${folder}`;
            if (!path.endsWith("/")) path += "/";
        }

        const response = await imagekit.listFiles({
            path,
            fileType: "image",
            limit,
            skip,
            sort: "DESC_CREATED",
        });

        const images = response
            .filter((item) => item.type === "file")
            .map((item) => ({
                fileId: item.fileId,
                name: item.name,
                filePath: item.filePath,
                url: item.url,
                thumbnail: item.thumbnail,
            }));

        return NextResponse.json({ images });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: error.code || error.message }, { status: 400 });
    }
}