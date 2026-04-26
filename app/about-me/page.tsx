"use client"; {/* since client "gallery" is using "use client" so to do parent files and thus must include here too */}
import Image from "next/image";
import { useState } from "react";
import Gallery from "../Components/gallery";


export default function AboutPage() {
  return (
    <>
        {/* <div className="h-screen bg-blue-500">hi</div> */} {/* Ig h screen just makes the element take up the whole screen */}
        {/* <div className="h-[50vh] bg-blue-500 border-1 border-red-500">hi</div> */}
        {/* <div className="bg-blue-500 border-1 flex justify-center items-center border-red-500 pt-50">hi</div> */}
        <h1 className="bg-blue-500 flex justify-center items-center border-1 border-red-500 h-50 lg:text-3xl">About Charlie</h1>
        
        {/* This is the thing for making the background only */}
        {/* <div className="w-full dark:bg-gray-900 spacing-y-12">  */}
        {/* <div className="w-full dark:bg-banner-2 space-y-12">  */}
        <div className="w-full dark:bg-banner-2 space-y-12"> 
            {/* content */}
            <div className="py-8 flex flex-col lg:flex-row justify-center gap-6">
                <p className="text-lg text-center">Here is a bunch of useless information about me nobody asked for!🗿</p>
            </div>

            {/* <div className="flex flex-col lg:flex-row justify-start items-center px-6">
                <div className="flex flex-col text-2xl underline font-bold text-gray-200">Photoshop
                    <div className="">I have experience with photoshop, and have taken up a whole lot of different jobs for others. Here </div>
                </div>
                
            </div> */}
            {/* <div className="max-w-7xl border-1 border-red-500 mx-auto flex flex-col lg:flex-row justify-start items-center px-6 gap-6"> */}
            {/* <div className="max-w-[calc(90%)] border-2 border-red-500 mx-auto flex flex-col lg:flex-row justify-start items-center px-6 gap-6"> so this line seems to keep sizing of the box relative to the screen size as opposed to above where it'll be fixed, prefer second one, scales to screen size */}
            <div className="max-w-[calc(90%)] border-2 border-red-500 mx-auto flex flex-col lg:flex-row justify-start items-center px-6 gap-6"> {/* so this line seems to keep sizing of the box relative to the screen size as opposed to above where it'll be fixed, prefer second one, scales to screen size */}
                {/* Left side */}
                {/* <div className="lg:w-[100vh] flex flex-col text-gray-200"> */}
                <div className="w-full lg:w-1/2 flex flex-col text-gray-200">
                    <h2 className="text-2xl font-bold underline">
                    Photoshop
                    </h2>
                    <p className="text-base font-normal no-underline">
                    I have experience with photoshop, and have taken up a whole lot of different jobs for others. Here are some things that I have worked on!
                    </p>
                </div>
                {/* Grid right side */}
                {/* <div className="w-full lg:w-1/2 grid grid-cols-2 grid-rows-2 gap-4 border-1 border-red-500"> */}
                <div className="w-full lg:w-1/2 border-1 border-red-500 p-6 m-auto">
                    <div className="flex justify-center items-center lg:text-xl underline text-blue-500">Click to view full photo!</div>
                    {/* Images go here... */}
                    <Gallery />
                </div>
            </div>

            {/* Another segment */}
            <div className="max-w-[calc(90%)] flex flex-col lg-flex-row mx-auto px-6 gap-6">
                {/* second gallery, perhaps could reuse with something?? prop saying what type it is, that way can reuse comp with different list based on what the thing is  */}
                <h3 className="w-full lg:w-1/3 font-bold text-underline">Favorite games</h3>
                <div className=""></div>
            </div>
            
            <div className="flex">
                temp
                {/* Grid here have detroit and lions here */}

                {/* tk fix spacing and images later */}
                {/* not tied to cols */}
            </div>
        </div>
    </>
  );
}



// --------------------


// export default function AboutPage() {
//   return (
//     <>
//         {/* <div className="h-screen bg-blue-500">hi</div> */} {/* Ig h screen just makes the element take up the whole screen */}
//         {/* <div className="h-[50vh] bg-blue-500 border-1 border-red-500">hi</div> */}
//         {/* <div className="bg-blue-500 border-1 flex justify-center items-center border-red-500 pt-50">hi</div> */}
//         <h1 className="bg-blue-500 flex justify-center items-center border-1 border-red-500 h-50 lg:text-3xl">About Charlie</h1>
        
//         {/* This is the thing for making the background only */}
//         {/* <div className="w-full dark:bg-gray-900 spacing-y-12">  */}
//         {/* <div className="w-full dark:bg-banner-2 space-y-12">  */}
//         <div className="w-full dark:bg-banner-2 space-y-12"> 
//             {/* content */}
//             <div className="py-8 flex flex-col lg:flex-row justify-center gap-6">
//                 <p className="text-lg">Here is a bunch of useless information about me nobody asked for!🗿</p>
//             </div>

//             {/* <div className="flex flex-col lg:flex-row justify-start items-center px-6">
//                 <div className="flex flex-col text-2xl underline font-bold text-gray-200">Photoshop
//                     <div className="">I have experience with photoshop, and have taken up a whole lot of different jobs for others. Here </div>
//                 </div>
                
//             </div> */}
//             {/* <div className="max-w-7xl border-1 border-red-500 mx-auto flex flex-col lg:flex-row justify-start items-center px-6 gap-6"> */}
//             {/* <div className="max-w-[calc(90%)] border-2 border-red-500 mx-auto flex flex-col lg:flex-row justify-start items-center px-6 gap-6"> so this line seems to keep sizing of the box relative to the screen size as opposed to above where it'll be fixed, prefer second one, scales to screen size */}
//             <div className="max-w-[calc(90%)] border-2 border-red-500 mx-auto flex flex-col lg:flex-row justify-start items-center px-6 gap-6"> {/* so this line seems to keep sizing of the box relative to the screen size as opposed to above where it'll be fixed, prefer second one, scales to screen size */}
//                 {/* Left side */}
//                 {/* <div className="lg:w-[100vh] flex flex-col text-gray-200"> */}
//                 <div className="w-full lg:w-1/2 flex flex-col text-gray-200">
//                     <h2 className="text-2xl font-bold underline">
//                     Photoshop
//                     </h2>
//                     <p className="text-base font-normal no-underline">
//                     I have experience with photoshop, and have taken up a whole lot of different jobs for others. Here are some things that I have worked on!
//                     </p>
//                 </div>
//                 {/* Grid right side */}
//                 <div className="w-full lg:w-1/2 grid grid-cols-2 grid-rows-2 gap-4 border-1 border-red-500">
//                     {/* Images go here... */}
//                     <div className="bg-gray-700 h-24 break-words">h</div>
//                     <img className="w-full h-auto lg:w-1/2" src="https://s.imgur.com/images/logo-1200-630.png" alt=""/>
//                     <Image className="w-full h-auto" width={200} height={200} src="/aboutMe/photoshop/Indoor_league.png" alt=""/>
//                     {/* <img className="w-full h-auto" src="https://s.imgur.com/images/logo-1200-630.png" alt=""/> */}
//                     <div className="bg-gray-700 h-24">d</div>
//                 </div>
//             </div>

//             {/* Another segment */}
//             <div className="max-w-[calc(90%)] flex flex-col lg-flex-row mx-auto px-6 gap-6">
//                 <h3 className="w-full lg:w-1/3 font-bold text-underline">Favorite games</h3>
//                 <div className=""></div>
//             </div>

//         </div>
//     </>
//   );
// }