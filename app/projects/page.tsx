export default function() {
    return (
        <>
            {/* flex-1 just makes children take up all available space on screen, {idk if it ends up affecting zoom tbh} 
                Also after setting the max width mus take up all space
                1. w-full (this is what scales with zoom)
                2. mx-auto centers it
            */}
            {/* Since I want the page content to go downward on the page regardless of platform need to use the flex col */}
            <div className="border-1 border-red-500 mx-auto w-full flex flex-col max-w-[calc(100%-2rem)] lg:max-w-[calc(100%-4rem)] justify-center bg-white/90 dark:bg-gray-800/80 rounded-xl px-6 py-8 space-y-12">
                <h1 className="text-center lg:text-3xl py-6">Projects</h1> {/* This doesn't center h1 without "justify center" on card as h1 takes up only the space require to make it (not a block elt) */}
                <div className="border-1 border-red-500 flex flex-col lg:flex-row gap-6">
                    <div className="w-1/2">Temp</div>
                    <div className="w-1/2">Temp</div>
                </div>

            </div>
        </>
    );
}