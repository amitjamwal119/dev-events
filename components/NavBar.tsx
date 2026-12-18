import Image from "next/image"
import Link from "next/link"

const NavBar = () => {
  return (
    <header>
      <nav>
        <Link href={"/"} className="logo">
        <Image src={"/icons/logo.png"} width={24} height={24} alt="logo-image"/>
        <p>DevEvent</p>
        </Link>

        <ul>
            <Link href={"/"}>Home</Link>
            <Link href={"/"}>Events</Link>
            <Link href={"/"}>Create Event</Link>
            <Link href={"/"}></Link>
        </ul>
      </nav>
    </header>
  )
}

export default NavBar
