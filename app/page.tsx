import Image from "next/image";
import navBar from "./Components/navbar";




export default function Home(){
  return(
    <>
      
      <div className="text-4xl text-gray-500">Todo App</div>
      {/* // Make the container for the header something else, to somehow center this for something */}
      <div className="flex flex-col flex-1 text-3xl items-center justify-center bg-zinc font-sans dark:bg-black sm:text-3xl">
        <h1 className="text-bruh">Charlie Hernandez</h1>
      </div>


    {/* <div className="px-4 md:px-6 lg:px-8"> */}
    {/* Card */}
      <div className="border-2 border-red-500 mx-auto w-full max-w-[calc(100%-2rem)] lg:max-w-[calc(100%-4rem)] bg-white/90 dark:bg-gray-800/80 rounded-xl shadow-lg py-8 px-6 space-y-12">
        {/* Content */}
        <h2 className="text-xl font-semibold mb-2">Title</h2>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          Your content goes here.
        </p>

        {/* Segment one (flex box) */}
        <div className="border-2 border-red-500 flex flex-col sm:flex-col lg:flex-row justify-start gap-6">
          <img className="w-full h-auto sm:w-full sm:h-auto lg:w-1/2 lg:h-auto" src="https://s.imgur.com/images/logo-1200-630.png" alt="" />
          <div className="">Computer Science Major at University of Michigan! Just looking for anywhere I belong! I may not be a genius but I'm loyal, I promise if you feed me (buy me a beer) I will stay by your side.</div> {/* lg:ml-10 */}
        </div>
        {/* Maybe instead just have all of the languages and courses I have taken -> or just like links to socials my-100 */}
        {/* Hobbies */}
        <div className="border-2 border-red-500 flex flex-col lg:flex-row justify-end lg:flex-row-reverse gap-6"> {/*my-100*/}
          {/* Add all of my photoshop images w-full h-auto lg:w-2/4 */}
          <img className="w-full h-auto lg:w-1/2" src="https://s.imgur.com/images/logo-1200-630.png" alt="" />
          <div className="lg:w-1/2">test 2 hallo</div>
        </div>
      </div>
    {/* </div> */}
    </>
  )
}
// export default function Home() {
//   return (
//     <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//       <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//         <Image
//           className="dark:invert"
//           src="/next.svg"
//           alt="Next.js logo"
//           width={100}
//           height={20}
//           priority
//         />
//         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
//           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
//             To get started, edit the page.tsx file.
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
//             Looking for a starting point or more instructions? Head over to{" "}
//             <a
//               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Templates
//             </a>{" "}
//             or the{" "}
//             <a
//               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Learning
//             </a>{" "}
//             center.
//           </p>
//         </div>
//         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
//           <a
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={16}
//               height={16}
//             />
//             Deploy Now
//           </a>
//           <a
//             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Documentation
//           </a>
//         </div>
//       </main>
//     </div>
//   );
// }
