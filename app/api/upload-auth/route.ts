import { getUploadAuthParams } from "@imagekit/next/server"

export async function GET() {
    try {
        const authenticationParameters = getUploadAuthParams({ // authenticationParams={ token, expire, signature }
            privateKey: process.env.IMAGEKIT_PRIVATE_KEY as string,
            publicKey: process.env.NEXT_PUBLIC_PUBLIC_KEY as string,
        });
        return Response.json({ 
            authenticationParameters,
            publicKey: process.env.NEXT_PUBLIC_PUBLIC_KEY 
        });
    } catch (error) {
        return Response.json(
            { 
                error:"Authentication failed for ImageKit!",
            },
            {status:500}
        );
    }
}