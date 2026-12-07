
import React from "react";
import "./about.css";

import {
    Target,
    HeartHandshake,
    Rocket,
    Users,
    MapPin,
    Phone,
    Mail,
    CalendarDays,
    Send
} from "lucide-react";

export default function About() {

    const statistics = [
        { number: "2018", label: "təsis ili" },
        { number: "48 000", label: "məzun" },
        { number: "3 200+", label: "tərəfdaş şirkət" },
        { number: "14", label: "filial və təlim mərkəzi" }
    ];

    const values = [
        {
            icon: <HeartHandshake size={21} />,
            title: "Etibar",
            description: "Hər vakansiya və usta yoxlanılır."
        },
        {
            icon: <Rocket size={21} />,
            title: "İnkişaf",
            description: "Kurslar real bazara hazırlayır."
        },
        {
            icon: <Users size={21} />,
            title: "Bərabərlik",
            description: "Hamı üçün açıq imkanlar, bütün rayonlarda."
        }
    ];

    const team = [
        {
            image: "/leyla.png",
            name: "Leyla Əliyeva",
            position: "Təsisçi və CEO"
        },
        {
            image: "/kamran.png",
            name: "Kamran Bağırov",
            position: "Əməliyyat direktoru"
        },
        {
            image: "/nigar.png",
            name: "Nigar Həsənova",
            position: "Təlim rəhbəri"
        },
        {
            image: "/orxan.png",
            name: "Orxan Quliyev",
            position: "Texnologiya rəhbəri"
        }
    ];

    const contacts = [
        {
            icon: <MapPin size={19} />,
            label: "Ünvan",
            value: "Bakı, Nizami küç. 45, AZ1000"
        },
        {
            icon: <Phone size={19} />,
            label: "Telefon",
            value: "+994 12 345 67 89"
        },
        {
            icon: <Mail size={19} />,
            label: "E-poçt",
            value: "info@venta.az"
        },
        {
            icon: <CalendarDays size={19} />,
            label: "İş saatları",
            value: "B.e. – Cümə, 09:00 – 18:00"
        }
    ];

    return (
        <main className="about-page">

            {/* HERO SECTION */}
            <section className="about-hero">
                <div className="about-container">

                    <div className="about-hero-content">

                        <div className="about-hero-text">
                            <span className="about-label">
                                HAQQIMIZDA
                            </span>

                            <h1>
                                Hər kəs üçün
                                <br />
                                bir peşə, bir iş.
                            </h1>

                            <p>
                                Venta Azərbaycanın təlim, tədris və işlə
                                təminat mərkəzidir. Biz insanları peşə
                                öyrədir, işəgötürənlərlə birləşdirir və
                                usta xidmətlərini bir platformaya toplayırıq.
                            </p>
                        </div>

                        <div className="about-hero-image">
                            <img
                                src="/baku.png"
                                alt="Bakı şəhəri"
                            />
                        </div>

                    </div>
                </div>
            </section>


            {/* STATISTICS AND VALUES */}
            <section className="about-info-section">
                <div className="about-container">

                    <div className="about-statistics">

                        {statistics.map((item, index) => (
                            <div className="stat-item" key={index}>
                                <strong>{item.number}</strong>
                                <span>{item.label}</span>
                            </div>
                        ))}

                    </div>


                    <div className="mission-values">

                        <div className="mission-card">

                            <Target size={27} />

                            <h2>Missiyamız</h2>

                            <p>
                                Hər bir azərbaycanlıya bacarıq
                                qazandırmaq və layiqli işə çıxış açmaq.
                            </p>

                        </div>


                        <div className="values-list">

                            {values.map((item, index) => (
                                <div className="value-card" key={index}>

                                    <div className="value-icon">
                                        {item.icon}
                                    </div>

                                    <div>
                                        <h3>{item.title}</h3>
                                        <p>{item.description}</p>
                                    </div>

                                </div>
                            ))}

                        </div>

                    </div>

                </div>
            </section>


            {/* TEAM SECTION */}
            <section className="team-section">
                <div className="about-container">

                    <h2>Komandamız</h2>

                    <div className="team-grid">

                        {team.map((member, index) => (
                            <div className="team-card" key={index}>

                                <div className="team-image">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                    />
                                </div>

                                <h3>{member.name}</h3>
                                <p>{member.position}</p>

                            </div>
                        ))}

                    </div>

                </div>
            </section>


            {/* CONTACT SECTION */}
            <section className="contact-section">
                <div className="about-container">

                    <div className="contact-grid">

                        {/* CONTACT FORM */}
                        <div className="contact-form-card">

                            <h2>Bizimlə əlaqə</h2>

                            <p className="contact-description">
                                Sualınız var? Formu doldurun, 1 iş günü
                                ərzində cavab verək.
                            </p>

                            <form className="about-contact-form">

                                <div className="form-row">

                                    <div className="form-group">
                                        <label>Ad, soyad</label>
                                        <input
                                            type="text"
                                            placeholder="Aygün Əliyeva"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Telefon</label>
                                        <input
                                            type="tel"
                                            placeholder="+994 50 123 45 67"
                                        />
                                    </div>

                                </div>


                                <div className="form-group">
                                    <label>Mövzu</label>

                                    <select defaultValue="">
                                        <option value="" disabled>
                                            Mövzu seçin
                                        </option>
                                        <option>
                                            Vakansiya ilə bağlı sual
                                        </option>
                                        <option>
                                            Kurslarla bağlı sual
                                        </option>
                                        <option>
                                            Usta xidmətləri
                                        </option>
                                        <option>
                                            Digər
                                        </option>
                                    </select>
                                </div>


                                <div className="form-group">
                                    <label>Mesaj</label>

                                    <textarea
                                        placeholder="Mesajınızı yazın..."
                                        rows="5"
                                    />
                                </div>


                                <button
                                    type="submit"
                                    className="contact-submit"
                                >
                                    Göndər
                                    <Send size={15} />
                                </button>

                            </form>

                        </div>


                        {/* CONTACT INFORMATION */}
                        <div className="contact-right">

                            <div className="contact-details">

                                {contacts.map((item, index) => (
                                    <div
                                        className="contact-detail"
                                        key={index}
                                    >

                                        <div className="contact-icon">
                                            {item.icon}
                                        </div>

                                        <div>
                                            <span>{item.label}</span>
                                            <strong>{item.value}</strong>
                                        </div>

                                    </div>
                                ))}

                            </div>


                            {/* MAP */}
                            <div className="contact-map">

                                <div className="map-marker">
                                    <MapPin size={22} />
                                </div>

                                <span className="map-location">
                                    Venta mərkəzi · Nizami küç. 45
                                </span>

                            </div>

                        </div>

                    </div>
                </div>
            </section>

        </main>
    );
}

