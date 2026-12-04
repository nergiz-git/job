import Link from "next/link";
import "./footer.css";
import Image from "next/image";

export default function Footer() {
    return (
        <footer className="footer">
              <div className="container">
            <div className="footer-content">
                <div>
                    <Image src="/logo2.png" alt="Logo" width={100} height={50} />
                    <p>Azərbaycanın təlim, tədris və işlə təminat mərkəzi. İş <br />
                        tap, peşə öyrən, xidmət göstər.
                    </p>
                    <button>App Store</button>
                    <button>Google Play</button>
                </div>


                <div>
                    <h3>Platforma</h3>
                    <Link href="/vacancies">Vakansiyalar</Link>
                    <Link href="/companies">Şirkətlər</Link>
                    <Link href="/courses">Kurslar</Link>
                    <Link href="/services">Xidmətlər</Link>
                </div>

                <div>
                    <h3>Şirkət</h3>
                    <Link href="/about">Haqqımızda</Link>
                    <Link href="/career">Karyera</Link>
                    <Link href="/contact">Əlaqə</Link>
                    <Link href="/press">Mətbuat</Link>
                </div>

                <div>
                    <h3>Dəstək</h3>
                    <p>Kömək mərkəzi</p>
                    <p>Məxfilik siyasəti</p>
                    <p>İstifadə şərtləri</p>
                    <p>Tez-tez suallar</p>
                </div>

                <div>
                    <h3>Əlaqə</h3>
                    <p>+994 12 345 67 89</p>
                    <p>info@venta.az</p>
                    <p>Bakı, Nizami küç. 45</p>
                </div>

            </div>

            <div className="footer-bottom">
                <p>© 2026 Venta. Bütün hüquqlar qorunur.</p>
                <p>Instagram · Facebook · LinkedIn · YouTube</p>
            </div>
</div>

        </footer >
    )
}
