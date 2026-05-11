import prisma from "@/lib/prisma";
import { clerkClient } from "@clerk/nextjs/server";

/**
 * Ensures a User record exists in Prisma for the given Clerk userId.
 * If the user doesn't exist, fetches their info from Clerk and creates the record.
 * Returns the Prisma user object.
 */
export async function ensureUser(userId) {
    if (!userId) {
        throw new Error("User not authenticated");
    }

    // Try to find existing user
    let user = await prisma.user.findUnique({
        where: { id: userId },
    });

    if (user) return user;

    // User doesn't exist in DB — fetch from Clerk and create
    const clerk = await clerkClient();
    const clerkUser = await clerk.users.getUser(userId);

    user = await prisma.user.create({
        data: {
            id: clerkUser.id,
            email: clerkUser.emailAddresses[0]?.emailAddress || "",
            name: `${clerkUser.firstName || ""} ${clerkUser.lastName || ""}`.trim() || "User",
            image: clerkUser.imageUrl || "",
        },
    });

    return user;
}
