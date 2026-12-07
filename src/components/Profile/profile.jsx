
"use client";

import { useState } from "react";
import {
  User, BriefcaseBusiness, GraduationCap, Sparkles,
  Award, MapPin, Download, Share2, CheckCircle2,
  Pencil, Check, Plus, Mail, Phone,
  Building2, Bookmark, Eye, Video, FileText,
  ExternalLink, Globe, X, Clock
} from "lucide-react";

import "./profile.css";

const tabs = [
  { id: "about", label: "Haqqında" },
  { id: "experience", label: "Təcrübə" },
  { id: "education", label: "Təhsil" },
  { id: "skills", label: "Bacarıqlar" },
  { id: "certificates", label: "Sertifikatlar" },
];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("about");
  const [editing, setEditing] = useState(false);
  const [about, setAbout] = useState(
    "7 illik təcrübəyə malik satış meneceriyəm. Pərakəndə və korporativ satış sahəsində komanda idarəetməsi, müştəri münasibətləri və satış planlarının icrası üzrə güclü nəticələrim var. Yeni bazarlara çıxış və uzunmüddətli tərəfdaşlıqlar qurmaq mənim əsas gücümdür."
  );
  const [draftAbout, setDraftAbout] = useState(about);
  const [showContact, setShowContact] = useState(true);
  const [isPublic, setIsPublic] = useState(true);
  const [saved, setSaved] = useState(false);

  const skills = [
    "Satış strategiyası",
    "Danışıqlar",
    "CRM (Bitrix24)",
    "Komanda idarəetməsi",
    "Müştəri münasibətləri",
    "MS Excel",
    "Hesabatlıq",
    "Təqdimat bacarığı",
  ];

  const experiences = [
    {
      position: "Satış meneceri",
      company: "Grandmart",
      type: "Tam ştat",
      date: "Yan 2022 — Hazırda",
      current: true,
      tasks: [
        "Bakı üzrə 6 filialın satış komandasını (14 nəfər) idarə edirəm.",
        "İllik satış həcmini 28% artırdım, aylıq planı 112%.",
      ],
    },
    {
      position: "Böyük satış məsləhətçisi",
      company: "Azersun Holding",
      type: "",
      date: "Mar 2020 — Dek 2021",
      current: false,
      tasks: [
        "HoReCa seqmentində 40+ yeni müştəri cəlb etdim.",
        "Müştəri saxlama göstəricisini 81%-dən 90%-ə qaldırdım.",
      ],
    },
    {
      position: "Satış nümayəndəsi",
      company: "Bravo Supermarket",
      type: "",
      date: "Sen 2018 — Fev 2020",
      current: false,
      tasks: [
        "Gündəlik 25+ müştəri görüşü və aylıq hesabatlar hazırladım.",
        "Ayın ən yaxşı işçisi mükafatını 3 dəfə qazandım.",
      ],
    },
  ];

  const education = [
    {
      name: "Bakı Dövlət Universiteti",
      degree: "Bakalavr · Marketinq və menecment",
      date: "2014 — 2018",
    },
    {
      name: "Azərbaycan Dövlət İqtisad Universiteti",
      degree: "Magistr · Biznesin idarə edilməsi",
      date: "2018 — 2020",
    },
  ];

  const certificates = [
    {
      name: "Peşəkar satış və danışıqlar texnikası",
      institution: "Bakı Biznes Akademiyası",
      date: "14 Sen 2025",
      number: "VNT-2025-048213",
      type: "Əyani",
      color: "orange",
    },
    {
      name: "B2B satışda CRM və satış hunisi",
      institution: "Satış Məktəbi",
      date: "22 Mar 2025",
      number: "VNT-2025-017740",
      type: "Onlayn canlı",
      color: "blue",
    },
    {
      name: "Müştəri xidməti və şikayətlərin idarəsi",
      institution: "Karyera Mərkəzi",
      date: "05 Noy 2024",
      number: "VNT-2024-092356",
      type: "Video dərslər",
      color: "green",
    },
  ];

  const scrollToSection = (id) => {
    setActiveTab(id);
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const saveAbout = () => {
    setAbout(draftAbout);
    setEditing(false);
  };

  const shareProfile = async () => {
    const url = window.location.href;

    if (navigator.share) {
      await navigator.share({
        title: "Nigar Həsənova - VENTA",
        url,
      });
    } else {
      await navigator.clipboard.writeText(url);
      alert("Profil linki kopyalandı!");
    }
  };

  const handleCV = () => {
    window.print();
  };

  return (
    <main className="profile-page">

      {/* COVER */}
      <section className="profile-cover">
        <div className="cover-image"></div>
      </section>

      {/* PROFILE HEADER */}
      <section className="profile-intro">
        <div className="profile-intro-inner">

          <div className="profile-main-info">
            <div className="profile-avatar">NH</div>

            <div className="profile-identity">
              <div className="profile-name-row">
                <h1>Nigar Həsənova</h1>

                <span className="available-badge">
                  <CheckCircle2 size={14} />
                  Açıq işə
                </span>
              </div>

              <div className="profile-meta">
                <strong>Satış meneceri</strong>
                <span><MapPin size={15} /> Bakı, Azərbaycan</span>
                <span><BriefcaseBusiness size={15} /> 7 il təcrübə</span>
              </div>
            </div>
          </div>

          <div className="profile-actions">
            <button className="cv-button" onClick={handleCV}>
              <Download size={17} />
              CV yüklə (PDF)
            </button>

            <button className="share-button" onClick={shareProfile}>
              <Share2 size={17} />
              Profili paylaş
            </button>
          </div>
        </div>

        {/* TABS */}
        <div className="profile-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`profile-tab ${
                activeTab === tab.id ? "active" : ""
              }`}
              onClick={() => scrollToSection(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* PROFILE CONTENT */}
      <div className="profile-content">
        <div className="profile-layout">

          {/* LEFT COLUMN */}
          <div className="profile-left">

            {/* ABOUT */}
            <section className="profile-card about-card" id="about">
              <div className="card-heading">
                <h2><User /> Haqqında</h2>

                <button
                  className="edit-button"
                  onClick={() => {
                    setDraftAbout(about);
                    setEditing(!editing);
                  }}
                >
                  {editing ? <X size={14} /> : <Pencil size={14} />}
                  {editing ? "Bağla" : "Redaktə olunur"}
                </button>
              </div>

              {editing ? (
                <div className="about-edit">
                  <textarea
                    value={draftAbout}
                    onChange={(e) => setDraftAbout(e.target.value)}
                    maxLength={600}
                  />
                  <span>{draftAbout.length} / 600 simvol</span>
                </div>
              ) : (
                <div className="about-text">
                  <p>{about}</p>
                  <span>{about.length} / 600 simvol</span>
                </div>
              )}

              <div className="about-actions">
                <button className="save-button" onClick={saveAbout}>
                  <Check size={17} />
                  Yadda saxla
                </button>

                <button
                  className="cancel-button"
                  onClick={() => {
                    setDraftAbout(about);
                    setEditing(false);
                  }}
                >
                  Ləğv et
                </button>
              </div>
            </section>

            {/* EXPERIENCE */}
            <section className="profile-card" id="experience">
              <div className="card-heading">
                <h2><BriefcaseBusiness /> İş təcrübəsi</h2>
              </div>

              <div className="experience-list">
                {experiences.map((item, index) => (
                  <div className="experience-item" key={index}>
                    <div className="timeline">
                      <span className={item.current ? "current-dot" : ""}></span>
                    </div>

                    <div className="experience-info">
                      <div className="experience-title">
                        <h3>{item.position}</h3>
                        {item.current && (
                          <span className="current-badge">Hazırda</span>
                        )}
                      </div>

                      <div className="experience-company">
                        {item.company}
                        {item.type && ` · ${item.type}`}
                        <span> · {item.date}</span>
                      </div>

                      <ul className="task-list">
                        {item.tasks.map((task, i) => (
                          <li key={i}>
                            <Check size={14} />
                            {task}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* EDUCATION */}
            <section className="profile-card" id="education">
              <div className="card-heading">
                <h2><GraduationCap /> Təhsil</h2>
              </div>

              <div className="education-list">
                {education.map((item, index) => (
                  <div className="education-item" key={index}>
                    <div className="education-icon">
                      <Building2 size={19} />
                    </div>

                    <div className="education-info">
                      <h3>{item.name}</h3>
                      <p>{item.degree}</p>
                    </div>

                    <span className="education-date">{item.date}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* SKILLS */}
            <section className="profile-card" id="skills">
              <div className="card-heading">
                <h2><Sparkles /> Bacarıqlar</h2>
              </div>

              <div className="skills-list">
                {skills.map((skill, index) => (
                  <span className="skill-tag" key={index}>
                    {skill}
                  </span>
                ))}
              </div>

              <h3 className="language-heading">Dil bilikləri</h3>

              <div className="language-list">
                {[
                  { name: "Azərbaycan dili", level: "Ana dili", percent: 100 },
                  { name: "İngilis dili", level: "B2 · Yuxarı orta", percent: 48 },
                  { name: "Rus dili", level: "C1 · İrəli", percent: 59 },
                  { name: "Türk dili", level: "B1 · Orta", percent: 37 },
                ].map((lang) => (
                  <div className="language-item" key={lang.name}>
                    <strong>{lang.name}</strong>
                    <div className="language-track">
                      <span style={{ width: `${lang.percent}%` }}></span>
                    </div>
                    <span className="language-level">{lang.level}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* CERTIFICATES */}
            <section className="profile-card certificates-card" id="certificates">
              <div className="card-heading certificates-heading">
                <h2><Award /> Sertifikatlar və kurslar</h2>
                <span>VENTA platformasında tamamlanmış · 3</span>
              </div>

              <div className="certificate-list">
                {certificates.map((item, index) => (
                  <div className="certificate-item" key={index}>
                    <div className={`certificate-icon ${item.color}`}>
                      {index === 0 ? (
                        <MapPin />
                      ) : index === 1 ? (
                        <Video />
                      ) : (
                        <CheckCircle2 />
                      )}
                    </div>

                    <div className="certificate-info">
                      <h3>{item.name}</h3>
                      <p>{item.institution} · Tamamlanıb: {item.date}</p>
                      <span>Sertifikat № {item.number}</span>
                    </div>

                    <div className="certificate-action">
                      <span className={`certificate-type ${item.color}`}>
                        {item.type}
                      </span>
                      <button>
                        Sertifikatı yoxla <ExternalLink size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

          </div>

          {/* RIGHT SIDEBAR */}
          <aside className="profile-right">

            {/* COMPLETION */}
            <section className="sidebar-card completion-card">
              <div className="completion-heading">
                <h2>Profil tamlığı</h2>
                <strong>85%</strong>
              </div>

              <div className="completion-track">
                <span></span>
              </div>

              <h3>Profili tamamla</h3>

              <div className="completion-item">
                <Plus />
                <span>Portfolio linki əlavə et</span>
                <strong>+5%</strong>
              </div>

              <div className="completion-item">
                <Plus />
                <span>Video təqdimat yüklə</span>
                <strong>+7%</strong>
              </div>

              <div className="completion-item">
                <Plus />
                <span>Tövsiyə məktubu əlavə et</span>
                <strong>+3%</strong>
              </div>
            </section>

            {/* CONTACT */}
            <section className="sidebar-card">
              <div className="sidebar-heading">
                <h2>Əlaqə məlumatları</h2>
                <label className="switch-label">
                  Göstər
                  <input
                    type="checkbox"
                    checked={showContact}
                    onChange={(e) => setShowContact(e.target.checked)}
                  />
                  <span className="switch"></span>
                </label>
              </div>

              {showContact && (
                <div className="contact-list">
                  <p><Mail /> nigar.hasanova@mail.az</p>
                  <p><Phone /> +994 50 412 38 76</p>
                  <p><MapPin /> Bakı, Nəsimi rayonu</p>
                  <p><Globe /> linkedin.com/in/nigar-hasanova</p>
                </div>
              )}
            </section>

            {/* JOB PREFERENCES */}
            <section className="sidebar-card job-preferences">
              <h2>İş seçimləri</h2>

              <div className="preference-row">
                <span>Gözlənilən maaş</span>
                <strong>2 500 – 3 200 ₼</strong>
              </div>

              <div className="preference-row">
                <span>İş növü</span>
                <div className="job-tags">
                  <span>Tam ştat</span>
                  <span>Uzaqdan</span>
                </div>
              </div>
            </section>

            {/* APPLICATIONS */}
            <section className="sidebar-card applications-card">
              <h2>Son müraciətlərim</h2>

              {[
                { position: "Satış departamenti rəhbəri", company: "Kapital Bank", status: "Baxılır", color: "yellow" },
                { position: "Regional satış meneceri", company: "Azercell", status: "Dəvət", color: "green" },
                { position: "Satış məsləhətçisi", company: "Baku Electronics", status: "Rədd", color: "red" },
              ].map((item, index) => (
                <div className="application-item" key={index}>
                  <div>
                    <h3>{item.position}</h3>
                    <span>{item.company}</span>
                  </div>
                  <span className={`application-status ${item.color}`}>
                    {item.status}
                  </span>
                </div>
              ))}

              <div className="saved-vacancies">
                <Bookmark size={16} />
                <span>Yadda saxlanılmış vakansiyalar</span>
                <strong>12</strong>
              </div>
            </section>

            {/* PRIVACY */}
            <section className="sidebar-card privacy-card">
              <div>
                <h3>Məxfilik</h3>
                <p>Şirkətlər profilimi görə bilər</p>
              </div>

              <label className="switch-label">
                <input
                  type="checkbox"
                  checked={isPublic}
                  onChange={(e) => setIsPublic(e.target.checked)}
                />
                <span className="switch"></span>
              </label>
            </section>

          </aside>
        </div>
      </div>
    </main>
  );
}
