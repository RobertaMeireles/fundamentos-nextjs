// components/Header/Header.js


import Link from "next/link";

export default function Header() {

    return <header>
        Meu Header

        <nav>
            <Link href="/">
            Ir para home
            </Link>

            <br></br>
            <Link href="/todo">
            Ir para meus todos
            </Link>

            <br></br>
            <Link href="/about">
            Ir para About 
            </Link>

            <br></br>
            <Link href="/products">
            Ir para produtos
            </Link>

            <br></br>
            <Link href="/products/2">
            Ir para produtos com id (products/[id])
            </Link>
        </nav>
        
    </header>;

}