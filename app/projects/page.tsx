import "../globals.css"


export default function() {
    return (
        <>
            {/* flex-1 just makes children take up all available space on screen, {idk if it ends up affecting zoom tbh} 
                Also after setting the max width mus take up all space
                1. w-full (this is what scales with zoom)
                2. mx-auto centers it
            */}
            {/* Since I want the page content to go downward on the page regardless of platform need to use the flex col */}
            <div className="border-1 border-red-500 mx-auto w-full flex flex-col max-w-[calc(100%-2rem)] lg:max-w-[calc(100%-4rem)] lg:items-center justify-center bg-white/90 dark:bg-gray-800/80 rounded-xl px-6 py-8 space-y-12">
                <h1 className="text-center text-3xl py-6">Projects</h1> {/* This doesn't center h1 without "justify center" on card as h1 takes up only the space require to make it (not a block elt) */}
                <div className="border-1 border-red-500 flex flex-col lg:flex-row justify-center items-center gap-6">
                    <div className="w-1/2 mx-auto text-xl text-center text-glow">This website</div>
                    <div className="w-1/2 mx-auto">Languages employed and tools used: Typescript (React), Tailwind css. Built in nextJS</div>
                </div>
                <div className="border-1 border-red-500 flex flex-col lg:flex-row items-center gap-6">
                    <div className="w-1/2 mx-auto text-xl text-center text-glow">Zone Management system</div>
                    <div className="w-1/2 mx-auto flex flex-col justify-center space-y-12">
                        <div>This was a tool being developed for a client with a learning disability with the aim of abstracting calculations needed in his day to day work among employees he manages in the company Supportive Hands in Neighborhood Enhancement.</div>
                        <div>This tool was developed after interviewing to understand requirements and working alongside AI to help design the website.</div>
                    </div>
                    
                </div>

                <div className="w-1/2 mx">

                </div>

            </div>
        </>
    );
}