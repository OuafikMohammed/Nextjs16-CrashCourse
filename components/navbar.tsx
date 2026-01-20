'use client'

import Link from "next/link"
import Image from "next/image"
// import { useEffect } from "react"
// import posthog from "posthog-js"

const Navbar = () => {
    // useEffect(() => {
    //     // Test event to verify PostHog is working
    //     posthog.capture('installation_test_event')
    // }, [])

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