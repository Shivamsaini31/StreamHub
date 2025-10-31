import { connectToDB } from "@/lib/db";
import Video, {IVideo} from "@/models/video";
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { transform } from "next/dist/build/swc/generated-native";

export async function GET() {
  try {
    await connectToDB();
    const videos = await Video.find().sort({ createdAt: -1 }).lean();
    if(!videos || videos.length===0){
        return NextResponse.json([],{status:200});
    }
    return NextResponse.json(videos, { status: 200 });
  } catch (error) {
    console.log("Error fetching videos:", error);
    return NextResponse.json(
        {error: "Failed to fetch videos"},
        { status: 500 }
    );
  }
}
export async function POST(request:NextRequest){
    try {
        const Session= await getServerSession(authOptions);
        if(!Session){
            return NextResponse.json(
                {error:"Unauthorized"},
                {status:401}
            );
        }
        await connectToDB();
        const body:IVideo=await request.json();
        if(
            !body.title ||
            !body.description ||
            !body.videoUrl ||
            !body.thumbnailUrl
        ){
            return NextResponse.json(
                {error:"Missing required fields"},
                {status:400}
            );  
        }
        const videoData={
            ...body,
            controls: body.controls ?? true,
            transformation:{
                height:1920,
                width: 1080,
                quality: body.transformation?.quality ?? 100,
            }
        };
        const newVideo= await Video.create(videoData);
        return NextResponse.json(
            newVideo,
            {status:201}
        );

    } catch (error) {
        return NextResponse.json(
            {error: "Failed to upload video"},
            {status:500}
        );
    }
}