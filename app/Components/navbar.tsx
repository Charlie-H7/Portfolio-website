// Ideally this is where I need to make the navbar; however since this is 
// using Tailwind styling we need to style within components

// Export to main page tsx
// import { Link } from "react-router-dom"; I Imagine that this is for vite

// Next.js
import Link from "next/link";

export default function NavBar() {
    return (
        <>
            <div className="flex gap-6 items-center">
                {/* <div>About me</div> */}
                {/* <a href="/about-me">About Me</a> */}
                <Link href="/">Home</Link>
                <Link href="/about-me">About Me</Link>
                <div>Test</div>
                <Link href="projects">Projects</Link>
                <Link href="/about-you">About You</Link>
            </div>
        </>
    )
}