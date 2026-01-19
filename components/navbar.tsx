import Link from "next/link"
import Image from "next/image"
const Navbar = () => {
    return (
        <header >
            <nav className="flex items-center justify-between p-4">
                <Link href="/" className="logo">
                    <Image src="/icons/logo.png" alt="logo" width={24} height={24} />
                    <p>DevEvent</p>
                </Link>
            </nav>
            <ul className="list-none">
                <Link href="/">Home</Link>
                <Link href="/events">Events</Link>
                <Link href="/">Create Event</Link>
            </ul>
        </header>
    )
}

export default Navbar