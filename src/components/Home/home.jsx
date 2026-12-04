
import "./home.css";
import {
    Search,
    BriefcaseBusiness,
    MapPin,
    Sparkles,
    GraduationCap,
    Check,
    ShoppingCart,
    Truck,
    Utensils,
    Landmark,
    Laptop,
    Hammer,
    Bookmark,
    Code,
    Calculator,
    Languages,
    Scissors,
    Wrench,
    Zap,
    Paintbrush,
    ArrowRight,
    UserPlus,
    FileText,
    Send,
    Apple,
    Play
} from "lucide-react";

export default function Home() {
    return (
        <>
            <section className="hero">
                <div className="container">
                    <div className="hero-content">
                        <div className="hero-left">
                            <div className="hero-badge">
                                <Sparkles size={15} />
                                Azərbaycanın #1 təlim və iş platforması
                            </div>

                            <h1>
                                İş tap.
                                <br />
                                Peşə öyrən.
                                <br />
                                Xidmət göstər.
                            </h1>

                            <p className="hero-description">
                                Minlərlə vakansiya, peşəkar kurslar və
                                yaxınlığınızdakı ustalar — hamısı bir tətbiqdə.
                            </p>

                            <div className="search-box">
                                <div className="search-field">
                                    <span>Vəzifə</span>
                                    <strong>
                                        <BriefcaseBusiness size={17} />
                                        Satış məsləhətçisi
                                    </strong>
                                </div>

                                <div className="search-field">
                                    <span>Şəhər / rayon</span>
                                    <strong>
                                        <MapPin size={17} />
                                        Bakı
                                    </strong>
                                </div>

                                <button className="search-button">
                                    <Search size={17} />
                                    Axtar
                                </button>
                            </div>

                            <div className="popular">
                                <span>Populyar:</span>
                                {["Kuryer", "Kassir", "Satıcı", "Mühasib", "Operator"].map(
                                    (item) => (
                                        <button key={item}>{item}</button>
                                    )
                                )}
                            </div>
                        </div>

                        <div className="hero-right">
                            <img src="/glow.png" className="phone-bg-image" alt="Logo" />
                            <div className="phone">
                                <h3>Salam, Aygün</h3>

                                <div className="phone-search">
                                    <Search size={14} />
                                    Vakansiya axtar
                                </div>

                                {[
                                    ["G", "Satış məsləhətçisi", "Grandmart · 900 – 1200 ₼"],
                                    ["B", "Kuryer", "Bolt · 1100 – 1600 ₼"],
                                    ["A", "Operator", "Azercell · 1000 – 1300 ₼"],
                                    ["K", "Kassir", "Bravo · 800 – 950 ₼"],
                                ].map((job) => (
                                    <div className="phone-job" key={job[1]}>
                                        <div className="job-letter">{job[0]}</div>
                                        <div>
                                            <strong>{job[1]}</strong>
                                            <small>{job[2]}</small>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="course-notification">
                                <GraduationCap size={21} />
                                <div>
                                    <strong>Barista kursu</strong>
                                    <small>Sentyabr 12 başlaya bilər</small>
                                </div>
                            </div>

                            <div className="success-notification">
                                <Check size={19} />
                                <div>
                                    <strong>Müraciət göndərildi</strong>
                                    <small>Grandmart · indi</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


            </section>

            <section className="statistics">
                <div className="container statistics-content">
                    <div>
                        <h2>12 480</h2>
                        <p>aktiv vakansiya</p>
                    </div>

                    <div>
                        <h2>3 200+</h2>
                        <p>əməkdaş şirkət</p>
                    </div>

                    <div>
                        <h2>48 000</h2>
                        <p>kursant</p>
                    </div>

                    <div>
                        <h2>6 750</h2>
                        <p>təsdiqlənmiş usta</p>
                    </div>
                </div>
            </section>


            <section className="categories">
                <div className="container">
                    <div className="categories-header">
                        <div>
                            <h2>Kateqoriya üzrə axtar</h2>
                            <p>Sənayedən xidmətə — 24 sahədə vakansiya</p>
                        </div>

                        <a href="#">Hamısına bax →</a>
                    </div>

                    <div className="categories-grid">
                        {
                            [
                                ["shopping-cart", "Satış və ticarət", "2140 vakansiaya"],
                                ["truck", "Logistika, kuryer", "1 820 vakansiya"],
                                ["utensils", "Qida və HoReCa", "1 460 vakansiya"],
                                ["landmark", "Maliyyə, bank", "960 vakansiya"],
                                ["laptop", "İT və texnologiya", "720 vakansiya"],
                                ["hammer", "Tikinti, təmir", "1 310 vakansiya"],
                            ].map((category, index) => (
                                <div className={`category-card  ${index === 0 ? "active" : ""}`} key={category[1]}>
                                    <div className="category-icon">
                                        {index === 0 && <ShoppingCart size={19} />}
                                        {index === 1 && <Truck size={19} />}
                                        {index === 2 && <Utensils size={19} />}
                                        {index === 3 && <Landmark size={19} />}
                                        {index === 4 && <Laptop size={19} />}
                                        {index === 5 && <Hammer size={19} />}
                                    </div>
                                    <strong>{category[1]}</strong>
                                    <small>{category[2]}</small>
                                </div>
                            ))}
                    </div>
                </div>
            </section>


            <section className="featured-jobs">
                <div className="container">
                    <div className="featured-header">
                        <div>
                            <h2>Seçilmiş Vakansiyalar</h2>
                            <p>Bu həftənin yaxşı əklifləri</p>
                        </div>

                        <a href="#">Bütün vakansiyalar →</a>
                    </div>

                    <div className="jobs-grid">
                        {[
                            ["G", "Satış məsləhətçisi", "Grandmart", "900 - 1200 ₼", "Bakı", "Tam ştat"],
                            ["B", "Kuryer (velosiped)", "Bolt", "1 100 – 1 600 ₼", "Bakı", "Çevik qrafik"],
                            ["K", "Kredit mütəxəssisi", "Kapital Bank", "1 400 – 2 000 ₼", "Gəncə", "Tam ştat"],
                            ["A", "Çağrı mərkəzi operatoru", "Azercell", "1 000 – 1 300 ₼", "Bakı", "Növbəli"],
                            ["S", "Mühəndis köməkçisi", "SOCAR", "1 800 – 2 400 ₼", "Sumqayıt", "Tam ştat"],
                            ["P", "Mühasib", "PASHA Holding", "1 500 – 2 100 ₼", "Bakı", "Tam ştat"],
                        ].map((job) => (
                            <div className="job-card" key={job[1]}>
                                <div className="job-card-top">
                                    <div className="job-company-letter">{job[0]}</div>
                                    <button className="save-job">
                                        <Bookmark size={19} />
                                    </button>
                                </div>

                                <h3>{job[1]}</h3>
                                <p className="company-name">{job[2]}</p>
                                <h4>{job[3]}</h4>
                                <div className="job-tags">
                                    <span>{job[4]}</span>
                                    <span>{job[5]}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>


            </section>


            <section className="courses-section">
                <div className="container">
                    <h2 className="courses-title">Peşə öyrən, gəlirini artır</h2>
                    <div className="courses-content">
                        <div className="main-course">
                            <img src="./baristaa.png" alt="barista" />
                        </div>

                        <div className="course-list">
                            {[
                                ["code", "Veb proqramlaşdırma", "12 həftə · Onlayn", "290 ₼"],
                                ["calculator", "1C mühasibat uçotu", "8 həftə · Offline", "180 ₼"],
                                ["languages", "İngilis dili (B1)", "10 həftə · Hibrid", "150 ₼"],
                                ["scissors", "Bərbər sənəti", "5 həftə · Offline", "220 ₼"],
                            ].map((course, index) => (
                                <div className="course-card" key={course[1]}>
                                    <div className="course-icon">
                                        {index === 0 && <Code size={23} />}
                                        {index === 1 && <Calculator size={23} />}
                                        {index === 2 && <Languages size={23} />}
                                        {index === 3 && <Scissors size={23} />}
                                    </div>
                                    <div className="course-info">
                                        <strong>{course[1]}</strong>
                                        <small>{course[2]}</small>
                                    </div>

                                    <strong className="course-price">
                                        {course[3]}
                                    </strong>
                                </div>
                            ))
                            }
                        </div>
                    </div>
                </div>
            </section>




            <section className="services-section">
                <div className="container">
                    <div className="services-content">
                        <div className="services-left">
                            <div className="services-badge">
                                <MapPin size={14} />
                                Xidmət xəritəsi
                            </div>

                            <h2>
                                Yaxınlıqdakı usta bir
                                <br />
                                toxunuşla yanında
                            </h2>
                            <p className="services-description">
                                Santexnik, elektrik, təmir, dizayn, təmizlik —
                                təsdiqlənmiş ustalar xəritədə görünür,
                                müştərilər birbaşa əlaqə saxlayır.
                            </p>

                            <div className="services-tags">

                                <div className="service-tag">
                                    <Wrench size={14} />
                                    Santexnik
                                </div>

                                <div className="service-tag">
                                    <Zap size={14} />
                                    Elektrik
                                </div>

                                <div className="service-tag">
                                    <Paintbrush size={14} />
                                    Boyaçı
                                </div>

                                <div className="service-tag">
                                    <Sparkles size={14} />
                                    Təmizlik
                                </div>

                            </div>

                            <button className="services-button">
                                Usta kimi qoşul
                                <ArrowRight size={17} />
                            </button>

                        </div>


                        <div className="services-right">
                            <img src="./map.png"
                                alt="Yaxınlıqdakı ustaların xəritəsi" />
                        </div>
                    </div>
                </div>
            </section>



            <section className="companies-section">
                <div className="container">
                    <h2>3 200+ şirkət Venta ilə işçi axtarır</h2>
                    <div className="companies-list">

                        {[
                            "Grandmart",
                            "Bravo",
                            "Azercell",
                            "Kapital Bank",
                            "PASHA",
                            "SOCAR",
                            "Bolt",
                            "Azersun",
                        ].map((company) => (
                            <div className="company-card" key={company}>
                                {company}
                            </div>
                        ))}

                    </div>

                </div>
            </section>


            <section className="how-section">
                <div className="container">
                    <h2>Necə işləyir</h2>
                    <div className="steps">
                        <div className="step">
                            <div className="step-top">
                                <div className="step-icon active">
                                    <UserPlus size={22} />
                                </div>
                                <div className="step-line"></div>
                            </div>
                            <span className="step-number">01</span>
                            <h3>Qeydiyyat</h3>
                            <p>Telefon nömrəsi və FİN ilə 1 dəqiqəyə hesab açın, OTP ilə təsdiqləyin.</p>
                        </div>

                        <div className="step">
                            <div className="step-top">
                                <div className="step-icon">
                                    <FileText size={22} />
                                </div>
                                <div className="step-line"></div>
                            </div>
                            <span className="step-number">02</span>
                            <h3>CV hazırla</h3>
                            <p>Təhsil, təcrübə, bacarıqlar və vəzifələri bir profildə doldurun.</p>

                        </div>
                        <div className="step">
                            <div className="step-top">
                                <div className="step-icon">
                                    <Send size={22} />
                                </div>
                            </div>
                            <span className="step-number">03</span>
                            <h3>Müraciət et</h3>
                            <p>2–3 vəzifəyə müraciət edin və işəgötürənin cavabını tətbiqdə izləyin..</p>
                        </div>


                    </div>
                </div>

            </section>

            <section className="app-section">
                <div className="container">
                    <div className="app-banner">
                        <div className="app-info">
                            <h2>Venta cibində <br />
                                İş, kurs və usta bir toxunuşda.
                            </h2>
                            <p>Tətbiqi yüklə, profilini tamamla və ilk müraciətini bu gün göndər.</p>
                            <div className="app-buttons">
                                <button className="app-store">
                                    <Apple size={21} />
                                    <span>
                                        <small>Yüklə</small>
                                        App Store
                                    </span>
                                </button>
                                <button className="google-play">
                                    <Play size={21} />
                                    <span>
                                        <small>Əldə et</small>
                                        Google Play
                                    </span>
                                </button>

                            </div>
                        </div>
                        <div className="qr-card">
                            <img
                                src="./qrcard.png"
                                alt="QR kod"
                            />
                        </div>
                    </div>
                </div>

            </section>

        </>
    );
}
