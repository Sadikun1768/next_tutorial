"use client";

import Button from "../component/Button";
import Image from "next/image";
import SaImage from "@/public/images/sa.jpg"


export default function Contact({ children }) {


  return (
    <main className='mt-10'>
      <div>Contact Pages</div>

      <Image
        src={SaImage}
        alt="sapicture"
        width={300}
        height={200}
        placeholder="blur"
        className="rounded-full"
      />

      <Button />
    </main>

  )
}
