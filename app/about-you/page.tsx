import NavBar from "../Components/navbar";
import Image from "next/image";

export default function aboutYou() {
    return(
        <>
            <div className="relative w-full h-screen">
                <Image src="/about-you/cat-kiss.gif" alt="El gato!" fill className="object-cover"/>
            </div>
        </>
    )
}