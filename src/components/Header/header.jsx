// // import Link from "next/link";
// // import "./header.css";
// // import { Smartphone } from "lucide-react";
// // import Image from "next/image";



// // export default function Header() {
// //     return (
// //         <header className="header">
// //             <div className="container header-content">
// //                 <Link href="/" className="logo">
// //                     <img src="/logo.png" alt="Logo" />
// //                 </Link>
// //                 <nav>
// //                     <Link href="/vacancies">Vakansiyalar</Link>
// //                     <Link href="/companies">Şirkətlər</Link>
// //                     <Link href="/courses">Kurslar</Link>
// //                     <Link href="/services">Xidmətlər</Link>
// //                     <Link href="/about">Haqqımızda</Link>
// //                 </nav>

// //                 <div className="header-actions">
// //                     <Link href="/auth" className="login-btn">
// //                         Daxil ol
// //                     </Link>
// //                     <Link href="/register" className="register-btn">
// //                         Qeydiyyat
// //                     </Link>
// //                     {/* <button>Tətbiqi yüklə</button> */}
// //                     <button>
// //                         <Smartphone size={16} />Tətbiqi yüklə
// //                     </button>
// //                 </div>

// //             </div>
// //         </header>
// //     );
// // }





// "use client";

// import { useState, useEffect } from "react";
// import Link from "next/link";
// import "./header.css";
// import { Smartphone } from "lucide-react";

// export default function Header() {
//     const [isLoggedIn, setIsLoggedIn] = useState(false);

//     useEffect(() => {
//         setIsLoggedIn(!!localStorage.getItem("accessToken"));
//     }, []);

//     const handleLogout = async () => {
//         const refreshToken = localStorage.getItem("refreshToken");
//         const deviceId = localStorage.getItem("deviceId");

//         try {
//             if (refreshToken) {
//                 const response = await fetch(
//                     `${process.env.NEXT_PUBLIC_API_URL}/api/v1/web/Auth/logout`,
//                     {
//                         method: "POST",
//                         headers: {
//                             "Content-Type": "application/json",
//                         },
//                         body: JSON.stringify({
//                             refreshToken,
//                             deviceId,
//                         }),
//                     }
//                 );

//                 if (!response.ok) {
//                     console.error("Logout API xətası");
//                 }
//             }
//         } catch (error) {
//             console.error("Logout xətası:", error);
//         } finally {
//             localStorage.removeItem("accessToken");
//             localStorage.removeItem("refreshToken");
//             localStorage.removeItem("user");

//             setIsLoggedIn(false);
//             window.location.href = "/auth";
//         }
//     };

//     return (
//         <header className="header">
//             <div className="container header-content">
//                 <Link href="/" className="logo">
//                     <img src="/logo.png" alt="Logo" />
//                 </Link>

//                 <nav>
//                     <Link href="/vacancies">Vakansiyalar</Link>
//                     <Link href="/companies">Şirkətlər</Link>
//                     <Link href="/courses">Kurslar</Link>
//                     <Link href="/services">Xidmətlər</Link>
//                     <Link href="/about">Haqqımızda</Link>
//                 </nav>

//                 <div className="header-actions">
//                     {isLoggedIn ? (
//                         <>
//                             <Link href="/profile" className="login-btn">
//                                 Profilim
//                             </Link>

//                             <button
//                                 className="register-btn"
//                                 onClick={handleLogout}
//                             >
//                                 Çıxış
//                             </button>
//                         </>
//                     ) : (
//                         <>
//                             <Link href="/auth" className="login-btn">
//                                 Daxil ol
//                             </Link>

//                             <Link href="/register" className="register-btn">
//                                 Qeydiyyat
//                             </Link>
//                         </>
//                     )}

//                     <button>
//                         <Smartphone size={16} />
//                         Tətbiqi yüklə
//                     </button>
//                 </div>
//             </div>
//         </header>
//     );
// }












"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import "./header.css";
import { Smartphone, User, LogOut, ChevronDown } from "lucide-react";

export default function Header() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {
        setIsLoggedIn(!!localStorage.getItem("accessToken"));
    }, []);

    // Kənara klik və ya Escape ilə menyunu bağla
    useEffect(() => {
        if (!menuOpen) return;

        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setMenuOpen(false);
            }
        };
        const handleEscape = (e) => {
            if (e.key === "Escape") setMenuOpen(false);
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);
        };
    }, [menuOpen]);

    const handleLogout = async () => {
        const refreshToken = localStorage.getItem("refreshToken");
        const deviceId = localStorage.getItem("deviceId");

        try {
            if (refreshToken) {
                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/v1/web/Auth/logout`,
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                        },
                        body: JSON.stringify({
                            refreshToken,
                            deviceId,
                        }),
                    }
                );

                if (!response.ok) {
                    console.error("Logout API xətası");
                }
            }
        } catch (error) {
            console.error("Logout xətası:", error);
        } finally {
            localStorage.removeItem("accessToken");
            localStorage.removeItem("refreshToken");
            localStorage.removeItem("user");

            setIsLoggedIn(false);
            setMenuOpen(false);
            window.location.href = "/auth";
        }
    };

    return (
        <header className="header">
            <div className="container header-content">
                <Link href="/" className="logo">
                    <img src="/logo.png" alt="Logo" />
                </Link>

                <nav>
                    <Link href="/vacancies">Vakansiyalar</Link>
                    <Link href="/companies">Şirkətlər</Link>
                    <Link href="/courses">Kurslar</Link>
                    <Link href="/services">Xidmətlər</Link>
                    <Link href="/about">Haqqımızda</Link>
                </nav>

                <div className="header-actions">
                    {isLoggedIn ? (
                        <div className="user-menu" ref={menuRef}>
                            <button
                                type="button"
                                className="user-menu-trigger"
                                onClick={() => setMenuOpen((open) => !open)}
                                aria-haspopup="menu"
                                aria-expanded={menuOpen}
                                aria-label="Profil menyusu"
                            >
                                <User size={18} />
                                <ChevronDown
                                    size={16}
                                    className={menuOpen ? "chevron open" : "chevron"}
                                />
                            </button>

                            {menuOpen && (
                                <div className="user-menu-dropdown" role="menu">
                                    <Link
                                        href="/profile"
                                        className="user-menu-item"
                                        role="menuitem"
                                        onClick={() => setMenuOpen(false)}
                                    >
                                        <User size={16} />
                                        Profilim
                                    </Link>

                                    <button
                                        type="button"
                                        className="user-menu-item"
                                        role="menuitem"
                                        onClick={handleLogout}
                                    >
                                        <LogOut size={16} />
                                        Çıxış
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <>
                            <Link href="/auth" className="login-btn">
                                Daxil ol
                            </Link>

                            <Link href="/register" className="register-btn">
                                Qeydiyyat
                            </Link>
                        </>
                    )}

                    <button>
                        <Smartphone size={16} />
                        Tətbiqi yüklə
                    </button>
                </div>
            </div>
        </header>
    );
}
