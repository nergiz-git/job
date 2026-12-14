// import React from "react";
// import "./courses.css";

// import {
//     Search,
//     Grid2X2,
//     MapPin,
//     Video,
//     PlayCircle,
//     CalendarDays,
//     Clock,
//     Eye,
//     Star,
//     ChevronDown,
//     ArrowRight
// } from "lucide-react";

// export default function Courses() {

//     const categories = [
//         "Hamısı",
//         "İT",
//         "Biznes",
//         "Dillər",
//         "Gözəllik",
//         "Texniki peşələr",
//         "Satış"
//     ];

//     const courses = [
//         {
//             image: "/course-web.png",
//             category: "İT",
//             title: "Veb proqramlaşdırma",
//             formats: ["Əyani", "Onlayn canlı", "Video dərslər"],
//             date: "Bazar ertəsi, Çərşənbə, Cümə · 20:00",
//             duration: "46 dərs · 64 saat · Ömürlük giriş",
//             price: "290 ₼-dan",
//             rating: "4.8"
//         },
//         {
//             image: "/course-accounting.png",
//             category: "Biznes",
//             title: "1C mühasibat uçotu",
//             formats: ["Əyani"],
//             location: "Bakı, Nərimanov rayonu",
//             date: "Növbəti qrup: 15 Dekabr · 8 həftə",
//             price: "180 ₼",
//             rating: "4.7"
//         },
//         {
//             image: "/course-english.png",
//             category: "Dillər",
//             title: "İngilis dili (B1)",
//             formats: ["Əyani", "Onlayn canlı"],
//             location: "Bakı, Yasamal · qrup: 18 Dekabr",
//             date: "Onlayn canlı: Sal, Cümə · 19:00",
//             price: "95 ₼-dan",
//             rating: "4.9"
//         },
//         {
//             image: "/course-barista.png",
//             category: "Gözəllik",
//             title: "Peşəkar barista",
//             formats: ["Əyani"],
//             location: "Bakı, Səbail rayonu",
//             date: "Növbəti qrup: 12 Dekabr · 6 həftə",
//             price: "210 ₼",
//             rating: "4.8"
//         },
//         {
//             image: "/course-barber.png",
//             category: "Gözəllik",
//             title: "Bərbər sənəti",
//             formats: ["Əyani"],
//             location: "Gəncə, Kəpəz rayonu",
//             date: "Növbəti qrup: 18 Dekabr · 5 həftə",
//             price: "220 ₼",
//             rating: "4.8"
//         },
//         {
//             image: "/course-sales.png",
//             category: "Satış",
//             title: "Satış texnikaları",
//             formats: ["Əyani", "Onlayn canlı", "Video dərslər"],
//             date: "Çərşənbə, Şənbə · 11:00 · 20 Dekabr-dan",
//             duration: "32 dərs · 18 saat · Ömürlük giriş",
//             price: "120 ₼-dan",
//             rating: "4.6"
//         },
//         {
//             image: "/course-python.png",
//             category: "İT",
//             title: "Python proqramlaşdırma",
//             formats: ["Video dərslər"],
//             duration: "64 dərs · 42 saat",
//             price: "149 ₼",
//             rating: "4.9"
//         },
//         {
//             image: "/course-ux.png",
//             category: "İT",
//             title: "UI/UX dizayn (Figma)",
//             formats: ["Əyani", "Onlayn canlı", "Video dərslər"],
//             location: "Bakı, Nizami rayonu · qrup: 22 Dekabr",
//             date: "Canlı: B.e, Cümə · 19:00 · 54 video dərs",
//             price: "135 ₼-dan",
//             rating: "4.9"
//         },
//         {
//             image: "/course-electric.png",
//             category: "Texniki peşələr",
//             title: "Elektrik montajı",
//             formats: ["Əyani"],
//             location: "Sumqayıt, mərkəz",
//             date: "Növbəti qrup: 20 Dekabr · 7 həftə",
//             price: "160 ₼",
//             rating: "4.8"
//         }
//     ];

//     const upcomingGroups = [
//         {
//             day: "12",
//             month: "DEK",
//             format: "Əyani",
//             title: "Peşəkar barista",
//             location: "Bakı, Səbail rayonu",
//             schedule: "6 həftə · Çərşənbə, Cümə · 18:30",
//             places: "4 yer qalıb",
//             price: "210 ₼"
//         },
//         {
//             day: "15",
//             month: "DEK",
//             format: "Əyani",
//             title: "1C mühasibat uçotu",
//             location: "Bakı, Nərimanov rayonu",
//             schedule: "8 həftə · B.e, Çərşənbə · 19:00",
//             places: "9 yer qalıb",
//             price: "180 ₼"
//         },
//         {
//             day: "16",
//             month: "DEK",
//             format: "Onlayn canlı",
//             title: "Veb proqramlaşdırma",
//             location: "Zoom · canlı dərs",
//             schedule: "12 həftə · B.e, Çərşənbə, Cümə · 20:00",
//             places: "14 yer qalıb",
//             price: "290 ₼"
//         },
//         {
//             day: "18",
//             month: "DEK",
//             format: "Əyani",
//             title: "Bərbər sənəti",
//             location: "Gəncə, Kəpəz rayonu",
//             schedule: "5 həftə · Hər gün · 10:00",
//             places: "6 yer qalıb",
//             price: "220 ₼"
//         },
//         {
//             day: "19",
//             month: "DEK",
//             format: "Onlayn canlı",
//             title: "İngilis dili (B1)",
//             location: "Google Meet · canlı dərs",
//             schedule: "10 həftə · Sal, Cümə · 19:00",
//             places: "11 yer qalıb",
//             price: "95 ₼"
//         },
//         {
//             day: "22",
//             month: "DEK",
//             format: "Onlayn canlı",
//             title: "Satış texnikaları",
//             location: "Zoom · canlı dərs",
//             schedule: "4 həftə · Çərşənbə, Şənbə · 11:00",
//             places: "3 yer qalıb",
//             price: "120 ₼"
//         }
//     ];

//     return (
//         <div className="courses-page">

//             {/* HERO SECTION */}
//             <section className="courses-hero">
//                 <div className="courses-container">

//                     <div className="hero-content">

//                         <div className="hero-left">
//                             <span className="hero-label">KURSLAR</span>

//                             <h1>
//                                 Yeni peşə.
//                                 <br />
//                                 Yeni gəlir.
//                             </h1>

//                             <p>
//                                 Onlayn video dərslər və Bakı, Gəncə, Sumqayıtda
//                                 offline kurslar. Sertifikat və işə düzəlmə
//                                 dəstəyi ilə.
//                             </p>

//                             <div className="course-search">
//                                 <Search size={19} />

//                                 <input
//                                     type="text"
//                                     placeholder="Kurs və ya peşə axtar"
//                                 />

//                                 <button>Axtar</button>
//                             </div>

//                             <div className="hero-tabs">
//                                 <button className="selected">
//                                     <Grid2X2 size={15} />
//                                     Hamısı
//                                 </button>

//                                 <button>
//                                     <MapPin size={15} />
//                                     Əyani
//                                 </button>

//                                 <button>
//                                     <Video size={15} />
//                                     Onlayn canlı
//                                 </button>

//                                 <button>
//                                     <PlayCircle size={15} />

//                                     Video dərslər
//                                 </button>
//                             </div>
//                         </div>

//                         <div className="hero-images">

//                             <img
//                                 className="hero-image-main"
//                                 src="/hero-barber.png"
//                                 alt="Bərbər kursu"
//                             />

//                             <img
//                                 className="hero-image-top"
//                                 src="/hero-laptop.png"
//                                 alt="Proqramlaşdırma kursu"
//                             />

//                             <img
//                                 className="hero-image-bottom"
//                                 src="/hero-class.png"
//                                 alt="Təlim dərsi"
//                             />

//                             <div className="hero-stats">
//                                 <strong>48 000+</strong>
//                                 <span>məzun</span>
//                             </div>

//                         </div>

//                     </div>
//                 </div>
//             </section>


         
//             <section className="course-filter-section">
//                 <div className="courses-container">

//                     <div className="course-filter-top">

//                         <div className="course-categories">
//                             {categories.map((category, index) => (
//                                 <button
//                                     key={category}
//                                     className={index === 0 ? "active" : ""}
//                                 >
//                                     {category}
//                                 </button>
//                             ))}
//                         </div>

//                         <div className="course-sorting">

//                             <button>
//                                 Qiymət
//                                 <ChevronDown size={15} />
//                             </button>

//                             <button>
//                                 Səviyyə: Hamısı
//                                 <ChevronDown size={15} />
//                             </button>

//                             <button>
//                                 Ən populyar
//                                 <ChevronDown size={15} />
//                             </button>

//                         </div>

//                     </div>


//                     <div className="advanced-filters">

//                         <div className="format-row">

//                             <strong>Kurs formatı</strong>

//                             <label>
//                                 <input type="checkbox" />
//                                 <span className="format-icon offline">
//                                     <MapPin size={14} />
//                                 </span>
//                                 Əyani
//                                 <small>124</small>
//                             </label>

//                             <label>
//                                 <input type="checkbox" />
//                                 <span className="format-icon online">
//                                     <Video size={14} />
//                                 </span>
//                                 Onlayn canlı
//                                 <small>86</small>
//                             </label>

//                             <label>
//                                 <input type="checkbox" />
//                                 <span className="format-icon video-format">
//                                     <PlayCircle size={14} />
//                                 </span>
//                                 Video dərslər
//                                 <small>210</small>
//                             </label>

//                             <span className="filter-hint">
//                                 Bir neçə format seçə bilərsiniz
//                             </span>

//                         </div>


//                         <div className="format-row second-filter-row">

//                             <label className="toggle-filter">
//                                 <input type="checkbox" />
//                                 <span className="toggle-switch"></span>
//                                 Yalnız pulsuz önbaxışı olan
//                             </label>

//                             <button className="city-filter">
//                                 <MapPin size={15} />
//                                 Şəhər: Bütün şəhərlər
//                                 <ChevronDown size={14} />
//                             </button>

//                             <span className="filter-hint">
//                                 Yalnız Əyani seçildikdə aktivdir
//                             </span>

//                             <button className="date-filter">
//                                 <CalendarDays size={15} />
//                                 Başlama tarixi: İstənilən
//                                 <ChevronDown size={14} />
//                             </button>

//                         </div>

//                     </div>


//                     <div className="course-count">
//                         <p>
//                             <strong>420</strong> kurs tapıldı
//                         </p>

//                         <span>
//                             Əyani 124 · Onlayn canlı 86 · Video dərslər 210
//                         </span>
//                     </div>


             
//                     <div className="courses-grid">

//                         {courses.map((course, index) => (
//                             <div className="course-card" key={index}>

//                                 <div className="course-image">
//                                     <img
//                                         src={course.image}
//                                         alt={course.title}
//                                     />

//                                     <span className="course-category">
//                                         {course.category}
//                                     </span>
//                                 </div>

//                                 <div className="course-card-body">

//                                     <div className="course-formats">
//                                         {course.formats.map((format) => (
//                                             <span
//                                                 key={format}
//                                                 className={`format-badge ${format === "Əyani"
//                                                     ? "badge-offline"
//                                                     : format === "Onlayn canlı"
//                                                         ? "badge-online"
//                                                         : "badge-video"
//                                                     }`}
//                                             >
//                                                 {format}
//                                             </span>
//                                         ))}
//                                     </div>

//                                     <h3>{course.title}</h3>

//                                     {course.location && (
//                                         <p>
//                                             <MapPin size={12} />
//                                             {course.location}
//                                         </p>
//                                     )}

//                                     {course.date && (
//                                         <p>
//                                             <CalendarDays size={12} />
//                                             {course.date}
//                                         </p>
//                                     )}

//                                     {course.duration && (
//                                         <p>
//                                             <Clock size={12} />
//                                             {course.duration}
//                                         </p>
//                                     )}

//                                     <div className="course-card-footer">
//                                         <strong>{course.price}</strong>

//                                         <span>
//                                             <Star size={13} />
//                                             {course.rating}
//                                         </span>
//                                     </div>

//                                 </div>

//                             </div>
//                         ))}

//                     </div>

//                 </div>
//             </section>


//             {/* UPCOMING GROUPS */}
//             <section className="upcoming-section">
//                 <div className="courses-container">

//                     <div className="upcoming-header">
//                         <h2>Tezliklə başlayan qruplar</h2>

//                         <a href="#">
//                             Bütün cədvəl
//                             <ArrowRight size={17} />
//                         </a>
//                     </div>


//                     <div className="upcoming-grid">

//                         {upcomingGroups.map((group, index) => (
//                             <div className="upcoming-card" key={index}>

//                                 <div className="date-box">
//                                     <strong>{group.day}</strong>
//                                     <span>{group.month}</span>
//                                 </div>

//                                 <div className="upcoming-info">

//                                     <span className={`upcoming-format ${
//                                         group.format === "Əyani"
//                                             ? "badge-offline"
//                                             : "badge-online"
//                                     }`}>
//                                         {group.format === "Əyani"
//                                             ? <MapPin size={13} />
//                                             : <Video size={13} />
//                                         }
//                                         {group.format}
//                                     </span>

//                                     <h3>{group.title}</h3>

//                                     <p>
//                                         <MapPin size={16} />
//                                         {group.location}
//                                     </p>

//                                     <p>
//                                         <CalendarDays size={16} />
//                                         {group.schedule}
//                                     </p>

//                                     <div className="upcoming-bottom">
//                                         <span>{group.places}</span>
//                                         <strong>{group.price}</strong>
//                                     </div>

//                                     <button className="register-button">
//                                         Qeydiyyat
//                                     </button>

//                                 </div>

//                             </div>
//                         ))}

//                     </div>

//                 </div>
//             </section>

//         </div>
//     );
// }




import React from "react";
import "./courses.css";

import {
    Search,
    Grid2X2,
    MapPin,
    Video,
    PlayCircle,
    CalendarDays,
    Clock,
    Eye,
    Star,
    ChevronDown,
    ArrowRight
} from "lucide-react";

export default function Courses() {

    const categories = [
        "Hamısı",
        "İT",
        "Biznes",
        "Dillər",
        "Gözəllik",
        "Texniki peşələr",
        "Satış"
    ];

    const courses = [
        {
            image: "/course-web.png",
            category: "İT",
            title: "Veb proqramlaşdırma",
            formats: ["Əyani", "Onlayn canlı", "Video dərslər"],
            date: "Bazar ertəsi, Çərşənbə, Cümə · 20:00",
            duration: "46 dərs · 64 saat · Ömürlük giriş",
            price: "290 ₼-dan",
            rating: "4.8"
        },
        {
            image: "/course-accounting.png",
            category: "Biznes",
            title: "1C mühasibat uçotu",
            formats: ["Əyani"],
            location: "Bakı, Nərimanov rayonu",
            date: "Növbəti qrup: 15 Dekabr · 8 həftə",
            price: "180 ₼",
            rating: "4.7"
        },
        {
            image: "/course-english.png",
            category: "Dillər",
            title: "İngilis dili (B1)",
            formats: ["Əyani", "Onlayn canlı"],
            location: "Bakı, Yasamal · qrup: 18 Dekabr",
            date: "Onlayn canlı: Sal, Cümə · 19:00",
            price: "95 ₼-dan",
            rating: "4.9"
        },
        {
            image: "/course-barista.png",
            category: "Gözəllik",
            title: "Peşəkar barista",
            formats: ["Əyani"],
            location: "Bakı, Səbail rayonu",
            date: "Növbəti qrup: 12 Dekabr · 6 həftə",
            price: "210 ₼",
            rating: "4.8"
        },
        {
            image: "/course-barber.png",
            category: "Gözəllik",
            title: "Bərbər sənəti",
            formats: ["Əyani"],
            location: "Gəncə, Kəpəz rayonu",
            date: "Növbəti qrup: 18 Dekabr · 5 həftə",
            price: "220 ₼",
            rating: "4.8"
        },
        {
            image: "/course-sales.png",
            category: "Satış",
            title: "Satış texnikaları",
            formats: ["Əyani", "Onlayn canlı", "Video dərslər"],
            date: "Çərşənbə, Şənbə · 11:00 · 20 Dekabr-dan",
            duration: "32 dərs · 18 saat · Ömürlük giriş",
            price: "120 ₼-dan",
            rating: "4.6"
        },
        {
            image: "/course-python.png",
            category: "İT",
            title: "Python proqramlaşdırma",
            formats: ["Video dərslər"],
            duration: "64 dərs · 42 saat",
            price: "149 ₼",
            rating: "4.9"
        },
        {
            image: "/course-ux.png",
            category: "İT",
            title: "UI/UX dizayn (Figma)",
            formats: ["Əyani", "Onlayn canlı", "Video dərslər"],
            location: "Bakı, Nizami rayonu · qrup: 22 Dekabr",
            date: "Canlı: B.e, Cümə · 19:00 · 54 video dərs",
            price: "135 ₼-dan",
            rating: "4.9"
        },
        {
            image: "/course-electric.png",
            category: "Texniki peşələr",
            title: "Elektrik montajı",
            formats: ["Əyani"],
            location: "Sumqayıt, mərkəz",
            date: "Növbəti qrup: 20 Dekabr · 7 həftə",
            price: "160 ₼",
            rating: "4.8"
        }
    ];

    const upcomingGroups = [
        {
            day: "12",
            month: "DEK",
            format: "Əyani",
            title: "Peşəkar barista",
            location: "Bakı, Səbail rayonu",
            schedule: "6 həftə · Çərşənbə, Cümə · 18:30",
            places: "4 yer qalıb",
            price: "210 ₼"
        },
        {
            day: "15",
            month: "DEK",
            format: "Əyani",
            title: "1C mühasibat uçotu",
            location: "Bakı, Nərimanov rayonu",
            schedule: "8 həftə · B.e, Çərşənbə · 19:00",
            places: "9 yer qalıb",
            price: "180 ₼"
        },
        {
            day: "16",
            month: "DEK",
            format: "Onlayn canlı",
            title: "Veb proqramlaşdırma",
            location: "Zoom · canlı dərs",
            schedule: "12 həftə · B.e, Çərşənbə, Cümə · 20:00",
            places: "14 yer qalıb",
            price: "290 ₼"
        },
        {
            day: "18",
            month: "DEK",
            format: "Əyani",
            title: "Bərbər sənəti",
            location: "Gəncə, Kəpəz rayonu",
            schedule: "5 həftə · Hər gün · 10:00",
            places: "6 yer qalıb",
            price: "220 ₼"
        },
        {
            day: "19",
            month: "DEK",
            format: "Onlayn canlı",
            title: "İngilis dili (B1)",
            location: "Google Meet · canlı dərs",
            schedule: "10 həftə · Sal, Cümə · 19:00",
            places: "11 yer qalıb",
            price: "95 ₼"
        },
        {
            day: "22",
            month: "DEK",
            format: "Onlayn canlı",
            title: "Satış texnikaları",
            location: "Zoom · canlı dərs",
            schedule: "4 həftə · Çərşənbə, Şənbə · 11:00",
            places: "3 yer qalıb",
            price: "120 ₼"
        }
    ];

    return (
        <div className="courses-page">

            {/* HERO SECTION */}
            <section className="courses-hero">
                <div className="courses-container">

                    <div className="hero-content">

                        <div className="hero-left">
                            <span className="hero-label">KURSLAR</span>

                            <h1>
                                Yeni peşə.
                                <br />
                                Yeni gəlir.
                            </h1>

                            <p>
                                Onlayn video dərslər və Bakı, Gəncə, Sumqayıtda
                                offline kurslar. Sertifikat və işə düzəlmə
                                dəstəyi ilə.
                            </p>

                            <div className="course-search">
                                <Search size={19} />

                                <input
                                    type="text"
                                    placeholder="Kurs və ya peşə axtar"
                                />

                                <button>Axtar</button>
                            </div>

                            <div className="hero-tabs">
                                <button className="selected">
                                    <Grid2X2 size={15} />
                                    Hamısı
                                </button>

                                <button>
                                    <MapPin size={15} />
                                    Əyani
                                </button>

                                <button>
                                    <Video size={15} />
                                    Onlayn canlı
                                </button>

                                <button>
                                    <PlayCircle size={15} />
                                    Video dərslər
                                </button>
                            </div>
                        </div>

                        <div className="hero-images">

                            <img
                                className="hero-image-main"
                                src="/hero-barber.png"
                                alt="Bərbər kursu"
                            />

                            <img
                                className="hero-image-top"
                                src="/hero-laptop.png"
                                alt="Proqramlaşdırma kursu"
                            />

                            <img
                                className="hero-image-bottom"
                                src="/hero-class.png"
                                alt="Təlim dərsi"
                            />

                            <div className="hero-stats">
                                <strong>48 000+</strong>
                                <span>məzun</span>
                            </div>

                        </div>

                    </div>
                </div>
            </section>


         
            <section className="course-filter-section">
                <div className="courses-container">

                    <div className="course-filter-top">

                        <div className="course-categories">
                            {categories.map((category, index) => (
                                <button
                                    key={category}
                                    className={index === 0 ? "active" : ""}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>

                        <div className="course-sorting">

                            <button>
                                Qiymət
                                <ChevronDown size={15} />
                            </button>

                            <button>
                                Səviyyə: Hamısı
                                <ChevronDown size={15} />
                            </button>

                            <button>
                                Ən populyar
                                <ChevronDown size={15} />
                            </button>

                        </div>

                    </div>


                    <div className="advanced-filters">

                        <div className="format-row">

                            <strong>Kurs formatı</strong>

                            <label>
                                <input type="checkbox" />
                                <span className="format-icon offline">
                                    <MapPin size={14} />
                                </span>
                                Əyani
                                <small>124</small>
                            </label>

                            <label>
                                <input type="checkbox" />
                                <span className="format-icon online">
                                    <Video size={14} />
                                </span>
                                Onlayn canlı
                                <small>86</small>
                            </label>

                            <label>
                                <input type="checkbox" />
                                <span className="format-icon video-format">
                                    <PlayCircle size={14} />
                                </span>
                                Video dərslər
                                <small>210</small>
                            </label>

                            <span className="filter-hint">
                                Bir neçə format seçə bilərsiniz
                            </span>

                        </div>


                        <div className="format-row second-filter-row">

                            <label className="toggle-filter">
                                <input type="checkbox" />
                                <span className="toggle-switch"></span>
                                Yalnız pulsuz önbaxışı olan
                            </label>

                            <button className="city-filter">
                                <MapPin size={15} />
                                Şəhər: Bütün şəhərlər
                                <ChevronDown size={14} />
                            </button>

                            <span className="filter-hint">
                                Yalnız  Əyani seçildikdə aktivdir
                            </span>

                            <button className="date-filter">
                                <CalendarDays size={15} />
                                Başlama tarixi: İstənilən
                                <ChevronDown size={14} />
                            </button>

                        </div>

                    </div>


                    <div className="course-count">
                        <p>
                            <strong>420</strong> kurs tapıldı
                        </p>

                        <span>
                            Əyani 124 · Onlayn canlı 86 · Video dərslər 210
                        </span>
                    </div>


             
                    <div className="catalog-grid">

                        {courses.map((course, index) => (
                            <div className="catalog-card" key={index}>

                                <div className="catalog-image">
                                    <img
                                        src={course.image}
                                        alt={course.title}
                                    />

                                    <span className="catalog-category">
                                        {course.category}
                                    </span>
                                </div>

                                <div className="catalog-body">

                                    <div className="catalog-formats">
                                        {course.formats.map((format) => (
                                            <span
                                                key={format}
                                                className={`format-badge ${format === "Əyani"
                                                    ? "badge-offline"
                                                    : format === "Onlayn canlı"
                                                        ? "badge-online"
                                                        : "badge-video"
                                                    }`}
                                            >
                                                {format}
                                            </span>
                                        ))}
                                    </div>

                                    <h3>{course.title}</h3>

                                    {course.location && (
                                        <p>
                                            <MapPin size={12} />
                                            {course.location}
                                        </p>
                                    )}

                                    {course.date && (
                                        <p>
                                            <CalendarDays size={12} />
                                            {course.date}
                                        </p>
                                    )}

                                    {course.duration && (
                                        <p>
                                            <Clock size={12} />
                                            {course.duration}
                                        </p>
                                    )}

                                    <div className="catalog-footer">
                                        <strong>{course.price}</strong>

                                        <span>
                                            <Star size={13} />
                                            {course.rating}
                                        </span>
                                    </div>

                                </div>

                            </div>
                        ))}

                    </div>

                </div>
            </section>


            {/* UPCOMING GROUPS */}
            <section className="upcoming-section">
                <div className="courses-container">

                    <div className="upcoming-header">
                        <h2>Tezliklə başlayan qruplar</h2>

                        <a href="#">
                            Bütün cədvəl
                            <ArrowRight size={17} />
                        </a>
                    </div>


                    <div className="upcoming-grid">

                        {upcomingGroups.map((group, index) => (
                            <div className="upcoming-card" key={index}>

                                <div className="date-box">
                                    <strong>{group.day}</strong>
                                    <span>{group.month}</span>
                                </div>

                                <div className="upcoming-info">

                                    <span className={`upcoming-format ${
                                        group.format === "Əyani"
                                            ? "badge-offline"
                                            : "badge-online"
                                    }`}>
                                        {group.format === "Əyani"
                                            ? <MapPin size={13} />
                                            : <Video size={13} />
                                        }
                                        {group.format}
                                    </span>

                                    <h3>{group.title}</h3>

                                    <p>
                                        <MapPin size={16} />
                                        {group.location}
                                    </p>

                                    <p>
                                        <CalendarDays size={16} />
                                        {group.schedule}
                                    </p>

                                    <div className="upcoming-bottom">
                                        <span>{group.places}</span>
                                        <strong>{group.price}</strong>
                                    </div>

                                    <button className="register-button">
                                        Qeydiyyat
                                    </button>

                                </div>

                            </div>
                        ))}

                    </div>

                </div>
            </section>

        </div>
    );
}
