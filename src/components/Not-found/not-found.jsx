
import Link from "next/link";

export default function NotFound() {
    return (
        <main className="not-found-page">
            <div className="not-found-content">

                <h1 className="not-found-number">404</h1>

                <h2>Axtardığınız səhifə tapılmadı</h2>

                <p>
                    Daxil etdiyiniz ünvan yanlışdır, səhifə
                    silinib və ya başqa yerə köçürülüb.
                    Axtarışdan istifadə edin və ya aşağıdakı
                    bölmələrdən birinə keçin.
                </p>

                <div className="not-found-search">
                    <input
                        type="text"
                        placeholder="Vakansiya, kurs və ya xidmət axtarın..."
                    />
                    <button type="button">Axtar</button>
                </div>

                <div className="not-found-buttons">
                    <Link href="/" className="not-found-primary">
                        Ana səhifəyə qayıt
                    </Link>

                    <Link href="/vacancies" className="not-found-secondary">
                        Vakansiyalara bax
                    </Link>
                </div>


                <div className="not-found-popular">
                    <h3>Populyar bölmələr</h3>

                    <div className="not-found-grid">

                        {/* Vakansiyalar */}
                        <Link href="/vacancies" className="not-found-card">
                            <div className="not-found-icon">
                                <svg viewBox="0 0 24 24" fill="none">
                                    <rect x="3" y="7" width="18" height="14" rx="2"
                                        stroke="currentColor" strokeWidth="2" />
                                    <path d="M9 7V4h6v3M12 7v14"
                                        stroke="currentColor" strokeWidth="2" />
                                </svg>
                            </div>
                            <h4>Vakansiyalar</h4>
                            <p>Min-lərlə aktual iş elanı</p>
                        </Link>

                        {/* Kurslar */}
                        <Link href="/courses" className="not-found-card">
                            <div className="not-found-icon">
                                <svg viewBox="0 0 24 24" fill="none">
                                    <path d="m2 9 10-5 10 5-10 5L2 9Z"
                                        stroke="currentColor" strokeWidth="2"
                                        strokeLinejoin="round" />
                                    <path d="M6 11v5c3 3 9 3 12 0v-5M22 9v6"
                                        stroke="currentColor" strokeWidth="2"
                                        strokeLinejoin="round" />
                                </svg>
                            </div>
                            <h4>Kurslar</h4>
                            <p>Əyani, onlayn və video kurslar</p>
                        </Link>

                        {/* Xidmətlər */}
                        <Link href="/services" className="not-found-card">
                            <div className="not-found-icon">
                                <svg viewBox="0 0 24 24" fill="none">
                                    <path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18a2 2 0 0 0 3 3l5.3-5.3a5 5 0 0 0 6.4-6.4L14 13l-3-3 3.7-3.7Z"
                                        stroke="currentColor" strokeWidth="2"
                                        strokeLinejoin="round" />
                                </svg>
                            </div>
                            <h4>Xidmətlər</h4>
                            <p>Peşəkar mütəxəssislər</p>
                        </Link>

                        {/* Şirkətlər */}
                        <Link href="/companies" className="not-found-card">
                            <div className="not-found-icon">
                                <svg viewBox="0 0 24 24" fill="none">
                                    <rect x="3" y="8" width="18" height="13" rx="1"
                                        stroke="currentColor" strokeWidth="2" />
                                    <path d="M8 8V4h8v4M7 12v2m5-2v2m5-2v2M7 17v2m5-2v2m5-2v2"
                                        stroke="currentColor" strokeWidth="2"
                                        strokeLinecap="round" />
                                </svg>
                            </div>
                            <h4>Şirkətlər</h4>
                            <p>İşəgötürənlər və rəylər</p>
                        </Link>

                    </div>
                </div>


            </div>
        </main>
    );
}
