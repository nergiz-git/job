
import "./vacancies.css";
import Link from "next/link";
import {
    Search,
    MapPin,
    Bookmark,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

const vacancies = [
    {
        letter: "G",
        title: "Satış məsləhətçisi",
        company: "Grandmart",
        location: "Bakı, Nəsimi",
        type: "Tam ştat",
        salary: "900 – 1 200 ₼",
        time: "2 saat əvvəl",
        urgent: true
    },
    {
        letter: "B",
        title: "Kassir",
        company: "Bravo",
        location: "Bakı, Yasamal",
        type: "Növbəli",
        salary: "800 – 950 ₼",
        time: "5 saat əvvəl"
    },
    {
        letter: "K",
        title: "Mağaza meneceri",
        company: "Kapital Bank Market",
        location: "Bakı, Xətai",
        type: "Tam ştat",
        salary: "1 300 – 1 700 ₼",
        time: "Dünən"
    },
    {
        letter: "A",
        title: "Satış nümayəndəsi",
        company: "Azərsun",
        location: "Bakı, Binəqədi",
        type: "Tam ştat",
        salary: "1 000 – 1 400 ₼",
        time: "Dünən",
        urgent: true
    },
    {
        letter: "O",
        title: "Satıcı-konsultant",
        company: "Oba Market",
        location: "Bakı, Sabunçu",
        type: "Yarım ştat",
        salary: "750 – 900 ₼",
        time: "2 gün əvvəl"
    },
    {
        letter: "E",
        title: "Mağaza administratoru",
        company: "Euroopt",
        location: "Bakı, Nərimanov",
        type: "Tam ştat",
        salary: "950 – 1 150 ₼",
        time: "3 gün əvvəl"
    }
];
export default function Vacancies() {
    return (
        <div className="vacancies-page">
            <section className="vacancy-search">
                <div className="container">
                    <h1>12 480 aktiv vakansiya</h1>
                    <div className="search-bar">
                        <div className="search-input">
                            <Search size={20} color="#E8174F" className="search" />
                            <input type="text" placeholder="Vəzifə, açar söz və ya şirkət" />
                        </div>
                        <div className="search-location">
                            <MapPin size={19} color="#E8174F" />
                            <span>Bakı, bütün rayonlar</span>
                        </div>
                        <button className="search-button">Axtar</button>
                    </div>
                </div>
            </section>







            <section className="vacancies-content">

                <aside className="vacancy-filters">

                    <div className="filter-header">
                        <h3>Filtrlər</h3>
                        <button>Sıfırla</button>
                    </div>

                    <div className="filter-group">
                        <h4>KATEQORİYA</h4>

                        {[
                            ["Satış və ticarət", "2 140"],
                            ["Logistika, kuryer", "1 820"],
                            ["Qida və HoReCa", "1 460"],
                            ["Maliyyə, bank", "960"],
                            ["İT və texnologiya", "720"]
                        ].map((item, index) => (
                            <label className="filter-option" key={item[0]}>
                                <input type="checkbox" defaultChecked={index === 0} />
                                <span>{item[0]}</span>
                                <small>{item[1]}</small>
                            </label>
                        ))}
                    </div>

                    <div className="filter-group">
                        <h4>ŞƏHƏR / RAYON</h4>

                        {[
                            ["Bakı", "7 320"],
                            ["Gəncə", "840"],
                            ["Sumqayıt", "690"],
                            ["Lənkəran", "310"]
                        ].map((item, index) => (
                            <label className="filter-option" key={item[0]}>
                                <input type="checkbox" defaultChecked={index === 0} />
                                <span>{item[0]}</span>
                                <small>{item[1]}</small>
                            </label>
                        ))}
                    </div>

                    <div className="filter-group salary-filter">
                        <h4>MAAŞ (₼)</h4>

                        <div className="salary-range">
                            <input type="range" min="800" max="2500" defaultValue="1500" />
                        </div>

                        <div className="salary-values">
                            <span>800 ₼</span>
                            <span>2 500 ₼</span>
                        </div>
                    </div>

                    <div className="filter-group">
                        <h4>ŞTAT</h4>

                        {[
                            ["Tam ştat", "8 400"],
                            ["Yarım ştat", "1 900"],
                            ["Çevik qrafik", "1 300"],
                            ["Staj", "880"]
                        ].map((item, index) => (
                            <label className="filter-option" key={item[0]}>
                                <input type="checkbox" defaultChecked={index === 0} />
                                <span>{item[0]}</span>
                                <small>{item[1]}</small>
                            </label>
                        ))}
                    </div>

                </aside>

                {/* Vacancy Results */}
                <div className="vacancy-results">

                    <div className="results-header">
                        <p>2 140 nəticə · Satış və ticarət, Bakı</p>

                        <button className="sort-button">
                            Sıralama: Ən yeni
                            <ChevronDown size={15} />
                        </button>
                    </div>

                    {/* Vacancy Cards */}
                    <div className="vacancy-list">

                        {vacancies.map((vacancy, index) => (
                            <div className="vacancy-card" key={index}>

                                {/* Yalnız Satış məsləhətçisi üçün keçid */}
                                {vacancy.title === "Satış məsləhətçisi" && (
                                    <Link
                                        href="/satis-meslehetcisi"
                                        className="vacancy-card-overlay"
                                        aria-label="Satış məsləhətçisi vakansiyasına bax"
                                    />
                                )}

                                {/* Şirkət hərfi */}
                                <div className="company-letter">
                                    {vacancy.letter}
                                </div>

                                {/* Vakansiya məlumatları */}
                                <div className="vacancy-info">

                                    <div className="vacancy-title">
                                        <h3>{vacancy.title}</h3>

                                        {vacancy.urgent && (
                                            <span className="urgent-badge">
                                                Təcili
                                            </span>
                                        )}
                                    </div>

                                    <p>
                                        {vacancy.company}
                                        <span>·</span>
                                        {vacancy.location}
                                        <span>·</span>
                                        {vacancy.type}
                                    </p>

                                </div>

                                {/* Əməkhaqqı */}
                                <div className="vacancy-salary">
                                    <h3>{vacancy.salary}</h3>
                                    <small>{vacancy.time}</small>
                                </div>

                                {/* Yadda saxla */}
                                <button className="bookmark-button">
                                    <Bookmark size={17} />
                                </button>

                            </div>
                        ))}

                    </div>

                    {/* Pagination */}
                    <div className="pagination">

                        <button>
                            <ChevronLeft size={17} />
                        </button>

                        <button className="active">1</button>
                        <button>2</button>
                        <button>3</button>
                        <button>...</button>
                        <button>214</button>

                        <button>
                            <ChevronRight size={17} />
                        </button>

                    </div>

                </div>



            </section>
        </div>
    );
}