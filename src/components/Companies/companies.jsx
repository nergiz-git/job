
"use client";

import { useState } from "react";
import {
    BadgeCheck,
    Plus,
    Share2,
    CalendarDays,
    Users,
    MapPin,
    Star,
    Play,
} from "lucide-react";
import "./companies.css";

const vacancies = [
    {
        title: "Satış məsləhətçisi",
        location: "Bakı, Nəsimi",
        type: "Tam ştat",
        time: "2 saat əvvəl",
        salary: "900 – 1 200 ₼",
    },
    {
        title: "Kassir",
        location: "Bakı, Yasamal",
        type: "Növbəli",
        time: "5 saat əvvəl",
        salary: "800 – 950 ₼",
    },
    {
        title: "Anbar işçisi",
        location: "Bakı, Binəqədi",
        type: "Tam ştat",
        time: "Dünən",
        salary: "850 – 1 000 ₼",
    },
    {
        title: "Mağaza meneceri",
        location: "Sumqayıt",
        type: "Tam ştat",
        time: "2 gün əvvəl",
        salary: "1 600 – 2 100 ₼",
    },
];


const videos = [
    {
        id: 1,
        title: "Yeni filialın açılışı",
        duration: "0:42",
        image: "/photo1.png",
    },
    {
        id: 2,
        title: "Bir günümüz",
        duration: "0:58",
        image: "/photo2.png",
    },
    {
        id: 3,
        title: "Komanda gecəsi",
        duration: "1:05",
        image: "/photo3.png",
    },
    {
        id: 4,
        title: "Təlim günü",
        duration: "0:36",
        image: "/photo4.png",
    },
    {
        id: 5,
        title: "Karyera hekayəsi",
        duration: "0:51",
        image: "/photo5.png",
    },
];


export default function Companies() {
    const [activeTab, setActiveTab] = useState("Vakansiyalar");
    const [following, setFollowing] = useState(false);
    const [playingVideo, setPlayingVideo] = useState(null);

    const tabs = [
        "Haqqında",
        "Vakansiyalar",
        "Həyat Grandmartda",
        "Rəylər",
    ];

    return (
        <main className="company-page">
            {/* Cover */}
            <div className="company-cover">
                <img
                    src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1800"
                    alt="Grandmart mağazası"
                />
            </div>

            {/* Company information */}
            <section className="company-profile">
                <div className="company-main-info">
                    <div className="company-logo">G</div>

                    <div className="company-details">
                        <div className="company-title">
                            <h1>Grandmart</h1>
                            <span className="verified-company">
                                <BadgeCheck size={13} />
                                Təsdiqlənmiş
                            </span>
                        </div>

                        <p>
                            Pərakəndə satış · Bakı · 1 200 işçi · grandmart.az
                        </p>
                    </div>

                    <div className="company-actions">
                        <button
                            className={`follow-btn ${following ? "following" : ""}`}
                            onClick={() => setFollowing(!following)}
                        >
                            <Plus size={15} />
                            {following ? "İzlənilir" : "İzlə"}
                        </button>

                        <button
                            className="share-btn"
                            onClick={() => {
                                if (navigator.share) {
                                    navigator.share({
                                        title: "Grandmart",
                                        url: window.location.href,
                                    });
                                } else {
                                    navigator.clipboard.writeText(window.location.href);
                                    alert("Link kopyalandı!");
                                }
                            }}
                        >
                            <Share2 size={15} />
                            Paylaş
                        </button>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="company-tabs">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            className={activeTab === tab ? "active" : ""}
                            onClick={() => {
                                setActiveTab(tab);

                                if (tab === "Həyat Grandmartda") {
                                    document.getElementById("company-life")?.scrollIntoView({
                                        behavior: "smooth",
                                    });
                                }
                            }}
                        >
                            {tab}
                            {tab === "Vakansiyalar" && (
                                <span className="vacancy-count">· 14</span>
                            )}
                        </button>
                    ))}
                </nav>
            </section>

            {/* About and vacancies */}
            {activeTab === "Vakansiyalar" && (
                <section className="company-content">
                    <div className="vacancies-column">
                        <h2>Açıq vakansiyalar</h2>

                        <div className="vacancy-list">
                            {vacancies.map((vacancy, index) => (
                                <article className="vacancy-card" key={index}>
                                    <div className="vacancy-info">
                                        <h3>{vacancy.title}</h3>
                                        <p>
                                            {vacancy.location} <span>·</span> {vacancy.type}
                                            <span> · </span>
                                            {vacancy.time}
                                        </p>
                                    </div>

                                    <div className="vacancy-actions">
                                        <strong>{vacancy.salary}</strong>
                                        <button
                                            onClick={() =>
                                                alert(`${vacancy.title} vakansiyasının detalları`)
                                            }
                                        >
                                            Bax
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>

                    <CompanyAbout />
                </section>
            )}

            {/* About tab */}
            {activeTab === "Haqqında" && (
                <section className="company-content">
                    <div className="about-description">
                        <h2>Grandmart haqqında</h2>
                        <p>
                            Grandmart Azərbaycanın aparıcı supermarket şəbəkələrindən
                            biridir. 2008-ci ildən bəri 40-dan çox filialda müştərilərinə
                            xidmət göstərir.
                        </p>

                        <h3>Bizimlə karyeranıza başlayın</h3>
                        <p>
                            Komandamıza qoşulun, yeni imkanlar qazanın və peşəkar
                            inkişafınız üçün bizimlə addımlayın.
                        </p>
                    </div>

                    <CompanyAbout />
                </section>
            )}

            {/* Company life */}


            <section className="company-life">
                <div className="life-heading">
                    <div>
                        <h2>Həyat Grandmartda</h2>
                        <p>Komandamızın gündəlik həyatından qısa videolar</p>
                    </div>

                    <button className="see-all-btn">
                        Hamısına bax <span>→</span>
                    </button>
                </div>

                <div className="video-list">
                    {videos.map((video) => (
                        <article className="video-card" key={video.id}>
                            <img src={video.image} alt={video.title} />

                            <div className="video-overlay"></div>

                            <button
                                className="video-play"
                                onClick={() => setPlayingVideo(video)}
                                aria-label={`${video.title} videosunu aç`}
                            >
                                <Play size={22} />
                            </button>

                            <div className="video-info">
                                <h3>{video.title}</h3>
                                <span>{video.duration}</span>
                            </div>
                        </article>
                    ))}
                </div>
            </section>



            {/* Reviews tab */}
            {activeTab === "Rəylər" && (
                <section className="company-content">
                    <div className="about-description">
                        <h2>İşçilərin rəyləri</h2>
                        <p>Grandmart haqqında işçi rəyləri tezliklə burada yerləşdiriləcək.</p>
                    </div>
                    <CompanyAbout />
                </section>
            )}

            {/* Video modal */}
            {playingVideo && (
                <div
                    className="video-modal"
                    onClick={() => setPlayingVideo(null)}
                >
                    <div
                        className="video-modal-content"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className="close-video"
                            onClick={() => setPlayingVideo(null)}
                        >
                            ×
                        </button>
                        <img src={playingVideo.image} alt={playingVideo.title} />
                        <h3>{playingVideo.title}</h3>
                        <p>
                            Video faylı əlavə edildikdən sonra burada oynadılacaq.
                        </p>
                    </div>
                </div>
            )}
        </main>
    );
}

function CompanyAbout() {
    return (
        <aside className="company-about-card">
            <h3>Şirkət haqqında</h3>

            <p>
                Grandmart Azərbaycanın aparıcı supermarket şəbəkələrindən biridir.
                2008-ci ildən bəri 40-dan çox filialda müştərilərini qarşılayır.
            </p>

            <div className="company-stat">
                <span>
                    <CalendarDays size={15} />
                    Təsis ili
                </span>
                <strong>2008</strong>
            </div>

            <div className="company-stat">
                <span>
                    <Users size={15} />
                    İşçi sayı
                </span>
                <strong>1 200</strong>
            </div>

            <div className="company-stat">
                <span>
                    <MapPin size={15} />
                    Filiallar
                </span>
                <strong>40+</strong>
            </div>

            <div className="company-stat">
                <span>
                    <Star size={15} />
                    Rəy
                </span>
                <strong>4.6 / 5</strong>
            </div>
        </aside>
    );
}
