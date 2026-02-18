

import { index } from "drizzle-orm/mysql-core";
import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import path from "path";
// import { Link } from "lucide-react";
import Link from 'next/link'

const AiTools = [
  {
    name: "AI Products Image",
    desc: "Generate stunning product images with our AI-powered image generator.",
    bannerImage: "/product-image.png",
    path: '/creative-ai-tools/product-images'

  },

  {
    name: "AI Products Video",
    desc: "Create engaging product videos with our AI-powered video generator.",
    bannerImage: "/product-video.png",
    path: '/'
  },

  {
    name: "AI Products Avatar",
    desc: "Generate high-quality, customizable avatars for your brand.",
    bannerImage: "/product-avatar.png",
    path: '/'
  },

]
function AiToolList() {
  return (
    <div>
      <h2 className="font-bold text-2xl mb-2">Creative AI Tools</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:grid-cols-3 gap-3">
        {AiTools.map((tool, index) => (
          <div key={index} className = "flex items-center justify-between p-7 bg-zinc-800 rounded-2xl" >
            <div>
                <h2 className="font-bold text-lg">{tool.name}</h2>
                <p className="opacity-60 mt-2">{tool.desc}</p>
                 
                 <Link href={tool.path}>
                    <Button className = 'mt-4'>Create Now</Button>
                 </Link>
                 
        
            </div>
             <Image src = {tool.bannerImage} alt= {tool.name} width={300} height={300} className="w-[200px]" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default AiToolList;