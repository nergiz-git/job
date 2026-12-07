
"use client";

import { useState } from "react";
import {
    Wrench,
    Zap,
    Paintbrush,
    Sparkles,
    CarFront,
    Laptop,
    Scissors,
    HardHat,
    Phone,
    Star,
    BadgeCheck,
    SlidersHorizontal,
    Search,
    Plus,
    Minus,
} from "lucide-react";
import "./services.css";

const categories = [
    { name: "Santexnik", count: 420, icon: Wrench },
    { name: "Elektrik", count: 380, icon: Zap },
    { name: "Təmir və boya", count: 510, icon: Paintbrush },
    { name: "Təmizlik", count: 290, icon: Sparkles },
    { name: "Avto usta", count: 340, icon: CarFront },
    { name: "Kompüter", count: 170, icon: Laptop },
    { name: "Gözəllik", count: 260, icon: Scissors },
];

const masters = [
    {
        id: 1,
        name: "Rəşad Məmmədov",
        category: "Santexnik",
        distance: "1.2 km",
        rating: "4.9",
        reviews: 132,
        price: "40 ₼ / saat",
        image: "https://i.pravatar.cc/100?img=12",
        position: { left: "55%", top: "56%" },
    },
    {
        id: 2,
        name: "Elvin Hüseynov",
        category: "Santexnik",
        distance: "2.4 km",
        rating: "4.8",
        reviews: 96,
        price: "35 ₼ / saat",
        image: "https://i.pravatar.cc/100?img=13",
        position: { left: "67%", top: "43%" },
    },
    {
        id: 3,
        name: "Tural Əliyev",
        category: "Santexnik",
        distance: "3.1 km",
        rating: "4.7",
        reviews: 74,
        price: "30 ₼ / saat",
        image: "https://i.pravatar.cc/100?img=14",
        position: { left: "31%", top: "68%" },
    },
    {
        id: 4,
        name: "Samir Qasımov",
        category: "Santexnik",
        distance: "4.0 km",
        rating: "4.9",
        reviews: 58,
        price: "45 ₼ / saat",
        image: "https://i.pravatar.cc/100?img=15",
        position: { left: "72%", top: "78%" },
    },
    {
        id: 5,
        name: "Orxan Əliyev",
        category: "Elektrik",
        distance: "1.8 km",
        rating: "4.9",
        reviews: 85,
        price: "35 ₼ / saat",
        image: "https://i.pravatar.cc/100?img=16",
        position: { left: "40%", top: "40%" },
    },
    {
        id: 6,
        name: "Murad Həsənov",
        category: "Təmir və boya",
        distance: "2.7 km",
        rating: "4.8",
        reviews: 61,
        price: "50 ₼ / saat",
        image: "https://i.pravatar.cc/100?img=17",
        position: { left: "62%", top: "62%" },
    },
    {
        id: 7,
        name: "Kamal Rzayev",
        category: "Təmizlik",
        distance: "2.1 km",
        rating: "4.7",
        reviews: 43,
        price: "25 ₼ / saat",
        image: "https://i.pravatar.cc/100?img=18",
        position: { left: "48%", top: "35%" },
    },
    {
        id: 8,
        name: "Ramin Quliyev",
        category: "Avto usta",
        distance: "3.5 km",
        rating: "4.9",
        reviews: 91,
        price: "40 ₼ / saat",
        image: "https://i.pravatar.cc/100?img=19",
        position: { left: "75%", top: "52%" },
    },
    {
        id: 9,
        name: "Emin Abdullayev",
        category: "Kompüter",
        distance: "1.9 km",
        rating: "4.8",
        reviews: 37,
        price: "30 ₼ / saat",
        image: "https://i.pravatar.cc/100?img=20",
        position: { left: "35%", top: "58%" },
    },
    {
        id: 10,
        name: "Fəridə Əliyeva",
        category: "Gözəllik",
        distance: "2.3 km",
        rating: "5.0",
        reviews: 52,
        price: "35 ₼ / saat",
        image: "https://i.pravatar.cc/100?img=44",
        position: { left: "60%", top: "48%" },
    },
];

export default function Services() {
    const [activeCategory, setActiveCategory] = useState("Santexnik");
    const [selectedMaster, setSelectedMaster] = useState(1);
    const [search, setSearch] = useState("");
    const [showFilter, setShowFilter] = useState(false);
    const [zoom, setZoom] = useState(1);

    //   const filteredMasters = masters.filter(
    //     (master) =>
    //       master.category === activeCategory &&
    //       master.name.toLowerCase().includes(search.toLowerCase())
    //   );
    const filteredMasters = masters.filter((master) => {
        const matchesName = master.name
            .toLowerCase()
            .includes(search.trim().toLowerCase());

        const matchesCategory =
            search.trim() !== "" || master.category === activeCategory;

        return matchesName && matchesCategory;
    });
    const selected = masters.find((master) => master.id === selectedMaster);

    return (
        <main className="services-page">
            {/* Header */}
            <section className="services-header container">
                <div>
                    <h1>Usta və xidmətlər</h1>
                    <p>
                        Yaxınlığınızdakı təsdiqlənmiş ustaları tapın və birbaşa əlaqə saxlayın.
                    </p>
                </div>

                <button className="join-master-btn">
                    <HardHat size={17} />
                    Usta kimi qoşul
                </button>
            </section>

            {/* Categories */}
            <section className="category-section container">
                {categories.map((category) => {
                    const Icon = category.icon;

                    return (
                        <button
                            key={category.name}
                            className={`category-card ${activeCategory === category.name ? "active" : ""
                                }`}
                            onClick={() => {
                                setActiveCategory(category.name);
                                setSearch("");
                                const firstMaster = masters.find(
                                    (master) => master.category === category.name
                                );
                                if (firstMaster) setSelectedMaster(firstMaster.id);
                            }}
                        >
                            <Icon size={24} strokeWidth={2.2} />
                            <div>
                                <h3>{category.name}</h3>
                                <span>{category.count} usta</span>
                            </div>
                        </button>
                    );
                })}
            </section>

            {/* Main content */}
            <section className="services-content">
                {/* Left side */}
                <div className="masters-section">
                    <div className="masters-top">
                        <h3>
                            {categories.find((item) => item.name === activeCategory)?.count}{" "}
                            {activeCategory.toLowerCase()} · Bakı
                        </h3>

                        <button
                            className={`filter-btn ${showFilter ? "filter-active" : ""}`}
                            onClick={() => setShowFilter(!showFilter)}
                        >
                            <SlidersHorizontal size={15} />
                            Filtr
                        </button>
                    </div>

                    {showFilter && (
                        <div className="filter-panel">
                            {/* <span>Ustaları ada görə axtarın</span> */}
                            <input
                                type="text"
                                placeholder="Ustanın adı..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    )}

                    <div className="masters-list">
                        {filteredMasters.length > 0 ? (
                            filteredMasters.map((master) => (
                                <article
                                    key={master.id}
                                    className={`master-card ${selectedMaster === master.id ? "selected" : ""
                                        }`}
                                    onClick={() => setSelectedMaster(master.id)}
                                >
                                    <img
                                        src={master.image}
                                        alt={master.name}
                                        className="master-avatar"
                                    />

                                    <div className="master-info">
                                        <div className="master-name">
                                            <h3>{master.name}</h3>
                                            <BadgeCheck size={17} />
                                        </div>

                                        <p>
                                            {master.category} · {master.distance}
                                        </p>

                                        <div className="master-rating">
                                            <Star size={13} />
                                            <strong>{master.rating}</strong>
                                            <span>({master.reviews} rəy) · {master.price}</span>
                                        </div>
                                    </div>

                                    <a
                                        href="tel:+994501234567"
                                        className="call-btn"
                                        onClick={(e) => e.stopPropagation()}
                                        aria-label={`${master.name} ilə əlaqə saxla`}
                                    >
                                        <Phone size={19} />
                                    </a>
                                </article>
                            ))
                        ) : (
                            <div className="empty-masters">
                                Bu kateqoriyada uyğun usta tapılmadı.
                            </div>
                        )}
                    </div>
                </div>

                {/* Right side - Map */}
                <div className="map-section">
                    <div className="map-search">
                        <Search size={16} />
                        {/* <input
              type="text"
              placeholder="Bu ərazidə axtar"
              aria-label="Bu ərazidə axtar"
            /> */}
                        <input
                            type="text"
                            placeholder="Bu ərazidə axtar"
                            aria-label="Bu ərazidə axtar"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div
                        className="map-canvas"
                        style={{ "--map-zoom": zoom }}
                    >
                        <div className="map-block block-one" />
                        <div className="map-block block-two" />
                        <div className="map-block block-three" />
                        <div className="map-block block-four" />
                        <div className="map-block block-five" />
                        <div className="map-block block-six" />
                        <div className="map-block block-seven" />
                        <div className="map-block block-eight" />
                        <div className="map-block block-nine" />

                        <div className="map-park park-one" />
                        <div className="map-park park-two" />
                        <div className="map-park park-three" />

                        <div className="search-radius" />

                        <div className="user-location" />

                        {filteredMasters.map((master) => (
                            <button
                                key={master.id}
                                className={`map-marker ${selectedMaster === master.id ? "marker-selected" : ""
                                    }`}
                                style={{
                                    left: master.position.left,
                                    top: master.position.top,
                                }}
                                onClick={() => setSelectedMaster(master.id)}
                                aria-label={master.name}
                            >
                                <Wrench size={19} />
                            </button>
                        ))}

                        <div className="map-controls">
                            <button onClick={() => setZoom(Math.min(zoom + 0.1, 1.5))}>
                                <Plus size={18} />
                            </button>
                            <button onClick={() => setZoom(Math.max(zoom - 0.1, 0.8))}>
                                <Minus size={18} />
                            </button>
                        </div>
                    </div>

                    {selected && filteredMasters.some((m) => m.id === selected.id) && (
                        <div className="map-master-card">
                            <img src={selected.image} alt={selected.name} />

                            <div className="map-master-info">
                                <h4>{selected.name}</h4>
                                <p>
                                    {selected.category} · {selected.distance} · {selected.rating} ★
                                </p>
                            </div>

                            <a href="tel:+994501234567">Zəng et</a>
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
}
