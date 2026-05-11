const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const product = await prisma.product.findFirst({
        where: { name: 'Bose QuietComfort Earbuds II' }
    });

    if (product) {
        await prisma.product.update({
            where: { id: product.id },
            data: {
                images: ['https://images.crutchfieldonline.com/ImageHandler/trim/869/652/products/2023/9/018/g018QCBD2MB-F.jpg']
            }
        });
        console.log('Updated Bose QC Earbuds II image successfully');
    } else {
        console.log('Product not found');
    }

    await prisma.$disconnect();
}

main().catch(e => {
    console.error(e);
    process.exit(1);
});
