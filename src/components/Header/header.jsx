import Link from "next/link";
import "./header.css";
import { Smartphone } from "lucide-react";
import Image from "next/image";



export default function Header() {
    return (
        <header className="header">
            <div className="container header-content">
                <div className="logo">
                    <Image
                        src="/logo.png"
                        alt="Logo"
                        width={100}
                        height={50}
                    />

                </div>
                <nav>
                    <Link href="/vacancies">Vakansiyalar</Link>
                    <Link href="/companies">Şirkətlər</Link>
                    <Link href="/courses">Kurslar</Link>
                    <Link href="/services">Xidmətlər</Link>
                    <Link href="/about">Haqqımızda</Link>
                </nav>

                <div className="header-actions">
                    <Link href="/auth" className="login-btn">
                        Daxil ol
                    </Link>
                    <Link href="/register" className="register-btn">
                        Qeydiyyat
                    </Link>
                    {/* <button>Tətbiqi yüklə</button> */}
                    <button>
                        <Smartphone size={16} />Tətbiqi yüklə
                    </button>
                </div>

            </div>
        </header>
    );
}