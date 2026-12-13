
"use client";

import { useState } from "react";
import {
    Building2,
    MapPin,
    BriefcaseBusiness,
    CalendarDays,
    Bookmark,
    Send,
    Check,
    CircleCheck,
    Wallet,
    Utensils,
    GraduationCap,
    ArrowRight
} from "lucide-react";

import "./vacancy-details.css";

const responsibilities = [
    "Müştərilərə məhsul haqqında məlumat vermək və seçimdə dəstək olmaq",
    "Rəflərin düzülüşünə və məhsulların təqdimatına nəzarət etmək",
    "Kassa və qəbul əməliyyatlarında komandaya kömək etmək",
    "Satış planının icrasında iştirak etmək"
];

const requirements = [
    "Orta və ya orta ixtisas təhsili",
    "Satış sahəsində təcrübə üstünlükdür (staj mümkündür)",
    "Azərbaycan dilində səlis, rus dilində danışıq bacarığı",
    "Məsuliyyətli, ünsiyyətcil və komanda ruhlu olmaq"
];

const skills = [
    "Müştəri xidməti",
    "Kassa",
    "Ünsiyyət",
    "Rus dili",
    "Komanda işi"
];

const benefits = [
    {
        icon: Wallet,
        title: "Rəsmi əmək müqaviləsi",
        description: "Vaxtında ödəniş"
    },
    {
        icon: Utensils,
        title: "Pulsuz nahar",
        description: "İş günləri"
    },
    {
        icon: GraduationCap,
        title: "Təlim",
        description: "Venta kurslarına endirim"
    }
];

export default function VacancyDetails() {
    const [saved, setSaved] = useState(false);

    return (
        <main className="vacancy-details-page">

            {/* VACANCY HEADER */}

            <section className="detail-hero">
                <div className="detail-container">

                    <div className="detail-breadcrumb">
                        <a href="/vacancies">Vakansiyalar</a>
                        <span>›</span>
                        <a href="/vacancies">Satış və ticarət</a>
                        <span>›</span>
                        <span>Satış məsləhətçisi</span>
                    </div>

                    <div className="detail-heading">

                        <div className="detail-logo">
                            G
                        </div>

                        <div className="detail-heading-info">

                            <h1>Satış məsləhətçisi</h1>

                            <div className="detail-meta">

                                <span>
                                    <Building2 size={16} />
                                    Grandmart
                                </span>

                                <span>
                                    <MapPin size={16} />
                                    Bakı, Nəsimi
                                </span>

                                <span>
                                    <BriefcaseBusiness size={16} />
                                    Tam ştat
                                </span>

                                <span>
                                    <CalendarDays size={16} />
                                    2 saat əvvəl
                                </span>

                            </div>

                        </div>

                    </div>
                </div>
            </section>

            {/* MAIN CONTENT */}

            <section className="detail-main">
                <div className="detail-container">

                    <div className="detail-grid">

                        {/* LEFT CONTENT */}

                        <div className="detail-left">

                            {/* ABOUT VACANCY */}

                            <div className="detail-card">

                                <h2>Vakansiya haqqında</h2>

                                <p className="detail-description">
                                    Grandmart mağazalar şəbəkəsinin Nəsimi
                                    filialı üçün enerjili satış məsləhətçisi
                                    axtarırıq. Siz müştərilərlə ünsiyyət
                                    quracaq, məhsul seçiminə kömək edəcək və
                                    mağaza standartlarına uyğun xidmət
                                    göstərəcəksiniz. Komandamız dostcasına
                                    və inkişaf yönümlüdür.
                                </p>

                            </div>

                            {/* RESPONSIBILITIES */}

                            <div className="detail-card">

                                <h2>Vəzifə öhdəlikləri</h2>

                                <ul className="detail-list">
                                    {responsibilities.map((item, index) => (
                                        <li key={index}>
                                            <Check size={17} />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>

                            </div>

                            {/* REQUIREMENTS */}

                            <div className="detail-card">

                                <h2>Tələblər</h2>

                                <ul className="detail-list requirements">
                                    {requirements.map((item, index) => (
                                        <li key={index}>
                                            <CircleCheck size={17} />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>

                            </div>

                            {/* SKILLS */}

                            <div className="detail-card">

                                <h2>Bacarıqlar</h2>

                                <div className="detail-skills">
                                    {skills.map((skill, index) => (
                                        <span key={index}>
                                            {skill}
                                        </span>
                                    ))}
                                </div>

                            </div>

                            {/* BENEFITS */}

                            <div className="detail-card benefits-card">

                                <h2>Təklif edirik</h2>

                                <div className="benefits-grid">

                                    {benefits.map((benefit, index) => {
                                        const Icon = benefit.icon;

                                        return (
                                            <div
                                                className="benefit-item"
                                                key={index}
                                            >
                                                <div className="benefit-icon">
                                                    <Icon size={23} />
                                                </div>

                                                <h3>{benefit.title}</h3>

                                                <p>{benefit.description}</p>
                                            </div>
                                        );
                                    })}

                                </div>

                            </div>

                        </div>

                        {/* RIGHT CONTENT */}

                        <aside className="detail-right">

                            {/* SALARY CARD */}

                            <div className="salary-detail-card">

                                <span className="salary-caption">
                                    Əməkhaqqı
                                </span>

                                <h2>900 – 1 200 ₼</h2>

                                <div className="salary-detail-info">

                                    <div>
                                        <span>Kateqoriya</span>
                                        <strong>Satış və ticarət</strong>
                                    </div>

                                    <div>
                                        <span>Təcrübə</span>
                                        <strong>0 – 1 il</strong>
                                    </div>

                                    <div>
                                        <span>Son tarix</span>
                                        <strong>30 Noyabr 2026</strong>
                                    </div>

                                </div>

                                <a
                                    href="/login"
                                    className="detail-apply-btn"
                                >
                                    Müraciət et
                                    <Send size={17} />
                                </a>

                                <button
                                    className={`detail-save-btn ${
                                        saved ? "saved" : ""
                                    }`}
                                    onClick={() => setSaved(!saved)}
                                >
                                    <Bookmark size={16} />
                                    {saved
                                        ? "Yadda saxlanıldı"
                                        : "Yadda saxla"}
                                </button>

                                <p className="salary-note">
                                    Müraciət üçün profilinizi (CV)
                                    tamamlamalısınız. 318 nəfər müraciət edib.
                                </p>

                            </div>

                            {/* COMPANY CARD */}

                            <div className="detail-company-card">

                                <div className="detail-company-header">

                                    <div className="detail-company-logo">
                                        G
                                    </div>

                                    <div>
                                        <h3>Grandmart</h3>
                                        <span>
                                            Pərakəndə satış · 1 200 işçi
                                        </span>
                                    </div>

                                </div>

                                <p>
                                    Azərbaycanın aparıcı supermarket
                                    şəbəkələrindən biri, 40-dan çox filialı.
                                </p>

                                <a href="/companies">
                                    Şirkət səhifəsinə keç · 14 vakansiya
                                    <ArrowRight size={16} />
                                </a>

                            </div>

                        </aside>

                    </div>
                </div>
            </section>

        </main>
    );
}
