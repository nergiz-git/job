
"use client";


import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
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


  const monthNames = ["Yan", "Fev", "Mar", "Apr", "May", "İyn", "İyl", "Avq", "Sen", "Okt", "Noy", "Dek"];

  const formatDate = (d) => {
    if (!d) return "";
    const date = new Date(d);
    return `${monthNames[date.getMonth()]} ${date.getFullYear()}`;
  };

  const [profileData, setProfileData] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [profileError, setProfileError] = useState("");


  const [experiences, setExperiences] = useState([]);
  const [experienceLoading, setExperienceLoading] = useState(true);
  const [experienceError, setExperienceError] = useState("");

  const [showExperienceForm, setShowExperienceForm] = useState(false);
  const [experienceSaving, setExperienceSaving] = useState(false);


  const [experienceForm, setExperienceForm] = useState({
    companyName: "",
    positionTitle: "",
    startDate: "",
    endDate: "",
    isCurrent: false,
    description: "",
  });

  const [skillsList, setSkillsList] = useState([]);
  const [languagesList, setLanguagesList] = useState([]);
  const [skillsMeta, setSkillsMeta] = useState({
    min: 3,
    max: null,
    languagesMax: 10,
    contentVersion: 0,
  });
  const [editingSkills, setEditingSkills] = useState(false);
  const [draftSkills, setDraftSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [skillsSaving, setSkillsSaving] = useState(false);
  const [skillsError, setSkillsError] = useState("");

  const [languageCatalog, setLanguageCatalog] = useState([]);
  const [levelOptions, setLevelOptions] = useState([]);
  const [degreeOpts, setDegreeOpts] = useState([]);
  const [draftLanguages, setDraftLanguages] = useState([]);


  const emptyEducationForm = {
    institutionName: "",
    degree: "",
    fieldOfStudy: "",
    startYear: "",
    endYear: "",
    isCurrent: false,
  };

  const [educations, setEducations] = useState([]);
  const [educationError, setEducationError] = useState("");
  const [educationSaving, setEducationSaving] = useState(false);
  const [showEducationForm, setShowEducationForm] = useState(false);
  const [editingEducationId, setEditingEducationId] = useState(null);
  const [educationForm, setEducationForm] = useState(emptyEducationForm);


  const [editingId, setEditingId] = useState(null);
  const fetchExperiences = async () => {
    try {
      setExperienceLoading(true);
      const res = await apiRequest("/api/v1/web/cv/experiences", undefined, "GET");
      console.log("GET EXPERIENCES:", res);

      const items = Array.isArray(res?.data)
        ? res.data
        : Array.isArray(res?.data?.items)
          ? res.data.items
          : [];

      setExperiences(items);
    } catch (error) {
      setExperienceError(error.message);
    } finally {
      setExperienceLoading(false);
    }
  };

  const emptyExperienceForm = {
    companyName: "",
    positionTitle: "",
    startDate: "",
    endDate: "",
    isCurrent: false,
    description: "",
  };

  const closeExperienceForm = () => {
    setExperienceForm(emptyExperienceForm);
    setEditingId(null);
    setExperienceError("");
    setShowExperienceForm(false);
  };


  const handleAddExperience = async (e) => {
    e.preventDefault();

    try {
      setExperienceSaving(true);
      setExperienceError("");

      const payload = {
        companyName: experienceForm.companyName,
        positionTitle: experienceForm.positionTitle,
        startDate: experienceForm.startDate,
        endDate: experienceForm.isCurrent ? null : experienceForm.endDate,
        isCurrent: experienceForm.isCurrent,
        description: experienceForm.description,
      };

      if (editingId) {
        await apiRequest(
          `/api/v1/web/cv/experiences/${editingId}`,
          payload,
          "PUT"
        );
      } else {
        await apiRequest("/api/v1/web/cv/experiences", payload, "POST");
      }

      await fetchExperiences();
      closeExperienceForm();
    } catch (error) {
      setExperienceError(error.message);
    } finally {
      setExperienceSaving(false);
    }
  };


  const fetchEducations = async () => {
    try {
      const res = await apiRequest("/api/v1/web/cv/educations", undefined, "GET");
      const items = Array.isArray(res?.data)
        ? res.data
        : Array.isArray(res?.data?.items)
          ? res.data.items
          : [];
      setEducations(items);
    } catch (error) {
      setEducationError(error.message);
    }
  };

  const closeEducationForm = () => {
    setEducationForm(emptyEducationForm);
    setEditingEducationId(null);
    setEducationError("");
    setShowEducationForm(false);
  };

  const handleSaveEducation = async (e) => {
    e.preventDefault();

    try {
      setEducationSaving(true);
      setEducationError("");

      const payload = {
        institutionName: educationForm.institutionName.trim(),
        degree: Number(educationForm.degree),
        fieldOfStudy: educationForm.fieldOfStudy.trim(),
        startYear: Number(educationForm.startYear),
        endYear: educationForm.isCurrent ? null : Number(educationForm.endYear),
        isCurrent: educationForm.isCurrent,
      };

      if (editingEducationId) {
        await apiRequest(`/api/v1/web/cv/educations/${editingEducationId}`, payload, "PUT");
      } else {
        await apiRequest("/api/v1/web/cv/educations", payload, "POST");
      }

      await fetchEducations();
      closeEducationForm();
    } catch (error) {
      setEducationError(error.message);
    } finally {
      setEducationSaving(false);
    }
  };

  const startEditEducation = (item) => {
    setEditingEducationId(item.id);
    setEducationForm({
      institutionName: item.institutionName || "",
      degree: item.degree ?? "",
      fieldOfStudy: item.fieldOfStudy || "",
      startYear: item.startYear ?? "",
      endYear: item.endYear ?? "",
      isCurrent: !!item.isCurrent,
    });
    setEducationError("");
    setShowEducationForm(true);
    document.getElementById("education")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleDeleteEducation = async (id) => {
    if (!window.confirm("Bu təhsil qeydini silmək istəyirsən?")) return;
    try {
      await apiRequest(`/api/v1/web/cv/educations/${id}`, undefined, "DELETE");
      await fetchEducations();
    } catch (error) {
      setEducationError(error.message);
    }
  };


  const applySkillsData = (data) => {
    setSkillsList(data?.skills || []);
    setLanguagesList(data?.languages || []);
    setSkillsMeta({
      min: data?.min ?? 3,
      max: data?.max ?? null,
      languagesMax: data?.languagesMax ?? 10,
      contentVersion: data?.contentVersion ?? 0,
    });
  };

  const fetchSkills = async () => {
    try {
      const res = await apiRequest("/api/v1/web/cv/skills", undefined, "GET");
      console.log("GET SKILLS:", res);
      applySkillsData(res?.data);
    } catch (error) {
      setSkillsError(error.message);
    }
  };

  const startEditSkills = () => {
    setDraftSkills(
      skillsList.map((s) => ({
        skillId: s.isCustom ? null : s.skillId,
        name: s.name,
      }))
    );
    setSkillInput("");
    setSkillsError("");
    setDraftLanguages(
      languagesList.map((l) => ({
        languageId: l.languageId,
        name: l.name,
        level: l.level,
      }))
    );
    setEditingSkills(true);
  };

  const cancelEditSkills = () => {
    setEditingSkills(false);
    setSkillInput("");
    setSuggestions([]);
    setSkillsError("");
  };

  const addSkill = (name, skillId = null) => {
    const trimmed = name.trim();

    if (trimmed.length < 2 || trimmed.length > 40) {
      setSkillsError("Bacarıq adı 2-40 simvol olmalıdır.");
      return;
    }
    if (draftSkills.some((s) => s.name.toLowerCase() === trimmed.toLowerCase())) {
      setSkillsError("Bu bacarıq artıq əlavə olunub.");
      return;
    }
    if (skillsMeta.max && draftSkills.length >= skillsMeta.max) {
      setSkillsError(`Maksimum ${skillsMeta.max} bacarıq əlavə edə bilərsiniz.`);
      return;
    }

    setDraftSkills((prev) => [...prev, { skillId, name: trimmed }]);
    setSkillInput("");
    setSkillsError("");
  };

  const removeSkill = (index) => {
    setDraftSkills((prev) => prev.filter((_, i) => i !== index));
    setSkillsError("");
  };
  const getDegreeLabel = (v) =>
    degreeOpts.find((d) => Number(d.value) === Number(v))?.label || "";

  const fetchCatalogs = async () => {
    try {
      const langRes = await apiRequest("/api/v1/web/Catalog/languages", undefined, "GET");
      setLanguageCatalog(Array.isArray(langRes?.data) ? langRes.data : []);

      const enumRes = await apiRequest("/api/v1/web/Catalog/enums", undefined, "GET");
      console.log("ENUMS:", enumRes);

      const groups = enumRes?.data || {};
      const findGroup = (name) =>
        groups[Object.keys(groups).find((k) => k.toLowerCase() === name.toLowerCase())] || [];

      setLevelOptions(findGroup("languageLevel"));
      setDegreeOpts(findGroup("educationLevel"));
    } catch (error) {
      console.error("CATALOG ERROR:", error);
    }
  };

  const addLanguage = (languageId) => {
    const lang = languageCatalog.find((l) => l.id === Number(languageId));
    if (!lang) return;
    if (draftLanguages.some((l) => l.languageId === lang.id)) return;
    if (draftLanguages.length >= skillsMeta.languagesMax) {
      setSkillsError(`Maksimum ${skillsMeta.languagesMax} dil əlavə edə bilərsiniz.`);
      return;
    }
    const defaultLevel = levelOptions[0]?.value ?? 1;
    setDraftLanguages((prev) => [
      ...prev,
      { languageId: lang.id, name: lang.name, level: defaultLevel },
    ]);
  };

  const changeLanguageLevel = (languageId, level) => {
    setDraftLanguages((prev) =>
      prev.map((l) => (l.languageId === languageId ? { ...l, level: Number(level) } : l))
    );
  };

  const removeLanguage = (languageId) => {
    setDraftLanguages((prev) => prev.filter((l) => l.languageId !== languageId));
  };


  const saveSkills = async () => {
    if (draftSkills.length < skillsMeta.min) {
      setSkillsError(`Ən azı ${skillsMeta.min} bacarıq seçməlisiniz.`);
      return;
    }

    try {
      setSkillsSaving(true);
      setSkillsError("");

      const payload = {
        skills: draftSkills.map((s) =>
          s.skillId ? { skillId: s.skillId } : { name: s.name }
        ),
        languages: draftLanguages.map((l) => ({
          languageId: l.languageId,
          level: Number(l.level),
        })),
        expectedVersion: skillsMeta.contentVersion,
      };

      await apiRequest("/api/v1/web/cv/skills", payload, "PUT");
      await fetchSkills();
      cancelEditSkills();
    } catch (error) {
      setSkillsError(error.message);
    } finally {
      setSkillsSaving(false);
    }
  };

  const handleDeleteExperience = async (id) => {
    if (!window.confirm("Bu təcrübəni silmək istəyirsən?")) return;

    try {
      await apiRequest(`/api/v1/web/cv/experiences/${id}`, undefined, "DELETE");
      await fetchExperiences();
    } catch (error) {
      setExperienceError(error.message);
    }
  };

  const startEditExperience = (item) => {
    setEditingId(item.id);
    setExperienceForm({
      companyName: item.companyName || "",
      positionTitle: item.positionTitle || "",
      startDate: item.startDate ? item.startDate.slice(0, 10) : "",
      endDate: item.endDate ? item.endDate.slice(0, 10) : "",
      isCurrent: !!item.isCurrent,
      description: item.description || "",
    });
    setExperienceError("");
    setShowExperienceForm(true);
    document.getElementById("experience")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  useEffect(() => {
    const getProfile = async () => {
      try {
        const response = await apiRequest(
          "/api/v1/web/Me",
          undefined,
          "GET"
        );

        setProfileData(response?.data);
      } catch (error) {
        setProfileError(error.message);
      } finally {
        setProfileLoading(false);
      }
    };

    getProfile();
  }, []);

  useEffect(() => {
    if (!editingSkills) return;

    const timer = setTimeout(async () => {
      try {
        const q = skillInput.trim();
        const url = `/api/v1/web/cv/skills/suggestions${q ? `?Search=${encodeURIComponent(q)}` : ""
          }`;
        const res = await apiRequest(url, undefined, "GET");
        setSuggestions(Array.isArray(res?.data) ? res.data : []);
      } catch {
        setSuggestions([]);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [editingSkills, skillInput]);



  useEffect(() => {
    fetchExperiences();
    fetchEducations();
    fetchSkills();
    fetchCatalogs();
  }, []);

  if (profileLoading) {
    return (
      <main className="profile-page">
        <p>Profil məlumatları yüklənir...</p>
      </main>
    );
  }

  if (profileError || !profileData?.candidate) {
    return (
      <main className="profile-page">
        <p>
          {profileError || "Namizəd profili tapılmadı."}
        </p>
      </main>
    );
  }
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


            <div className="profile-avatar">
              {profileData?.candidate?.initials || "NM"}
            </div>

            <div className="profile-identity">
              <div className="profile-name-row">
                <h1>
                  {profileData?.candidate?.firstName}{" "}
                  {profileData?.candidate?.lastName}
                </h1>

                {profileData?.candidate?.applyRequirements?.canApply && (
                  <span className="available-badge">
                    <CheckCircle2 size={14} />
                    Müraciət edə bilər
                  </span>
                )}
              </div>

              <div className="profile-meta">
                <strong>Namizəd</strong>
                <span>
                  <Phone size={15} />
                  {profileData?.phone || "Telefon qeyd edilməyib"}
                </span>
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
              className={`profile-tab ${activeTab === tab.id ? "active" : ""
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


                <button
                  className="edit-button"
                  onClick={() => {
                    if (showExperienceForm) {
                      closeExperienceForm();
                    } else {
                      setExperienceForm(emptyExperienceForm);
                      setEditingId(null);
                      setShowExperienceForm(true);
                    }
                  }}
                >
                  <Plus size={16} />
                  Təcrübə əlavə et
                </button>
              </div>


              {showExperienceForm && (
                <form className="experience-form" onSubmit={handleAddExperience}>
                  <div className="form-grid">
                    <div className="form-field">
                      <label>Şirkətin adı</label>
                      <input
                        type="text"
                        placeholder="Məs: Grandmart"
                        maxLength={150}
                        required
                        value={experienceForm.companyName}
                        onChange={(e) =>
                          setExperienceForm({ ...experienceForm, companyName: e.target.value })
                        }
                      />
                    </div>

                    <div className="form-field">
                      <label>Vəzifə</label>
                      <input
                        type="text"
                        placeholder="Məs: Satış meneceri"
                        maxLength={150}
                        required
                        value={experienceForm.positionTitle}
                        onChange={(e) =>
                          setExperienceForm({ ...experienceForm, positionTitle: e.target.value })
                        }
                      />
                    </div>

                    <div className="form-field">
                      <label>İşə başlama tarixi</label>
                      <input
                        type="date"
                        required
                        value={experienceForm.startDate}
                        onChange={(e) =>
                          setExperienceForm({ ...experienceForm, startDate: e.target.value })
                        }
                      />
                    </div>

                    <div className="form-field">
                      <label>İşdən ayrılma tarixi</label>
                      <input
                        type="date"
                        required={!experienceForm.isCurrent}
                        disabled={experienceForm.isCurrent}
                        value={experienceForm.endDate}
                        onChange={(e) =>
                          setExperienceForm({ ...experienceForm, endDate: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <label className="checkbox-field">
                    <input
                      type="checkbox"
                      checked={experienceForm.isCurrent}
                      onChange={(e) =>
                        setExperienceForm({
                          ...experienceForm,
                          isCurrent: e.target.checked,
                          endDate: "",
                        })
                      }
                    />
                    <span>Hazırda bu işdə çalışıram</span>
                  </label>

                  <div className="form-field">
                    <label>Gördüyünüz işlər və nailiyyətlər</label>
                    <textarea
                      placeholder="Gördüyünüz işlər və nailiyyətlər"
                      maxLength={1000}
                      value={experienceForm.description}
                      onChange={(e) =>
                        setExperienceForm({ ...experienceForm, description: e.target.value })
                      }
                    />
                    <small>{experienceForm.description.length} / 1000 simvol</small>
                  </div>

                  {experienceError && <p className="form-error">{experienceError}</p>}


                  <div className="form-actions">
                    <button type="submit" className="save-button" disabled={experienceSaving}>
                      <Check size={17} />
                      {experienceSaving
                        ? "Yadda saxlanılır..."
                        : editingId
                          ? "Dəyişiklikləri saxla"
                          : "Yadda saxla"}
                    </button>

                    <button
                      type="button"
                      className="cancel-button"
                      onClick={closeExperienceForm}
                    >
                      Ləğv et
                    </button>
                  </div>
                </form>
              )}

              <div className="experience-list">
                {experiences.map((item, index) => (
                  <div className="experience-item" key={item.id || index}>
                    <div className="timeline">
                      <span className={item.isCurrent ? "current-dot" : ""}></span>
                    </div>

                    <div className="experience-info">
                      <div className="experience-title">


                        <h3>{item.positionTitle}</h3>
                        {item.isCurrent && (
                          <span className="current-badge">Hazırda</span>
                        )}
                        <div className="experience-actions">
                          <button
                            type="button"
                            className="edit-button"
                            onClick={() => startEditExperience(item)}
                          >
                            <Pencil size={14} /> Redaktə
                          </button>

                          <button
                            type="button"
                            className="edit-button"
                            onClick={() => handleDeleteExperience(item.id)}
                          >
                            <X size={14} /> Sil
                          </button>
                        </div>
                      </div>

                      <div className="experience-company">
                        {item.companyName}
                        <span>
                          {" · "}
                          {formatDate(item.startDate)} —{" "}
                          {item.isCurrent ? "Hazırda" : formatDate(item.endDate)}
                        </span>
                      </div>

                      {item.description && (
                        <ul className="task-list">
                          {item.description
                            .split(/\r?\n/)
                            .map((line) => line.trim())
                            .filter(Boolean)
                            .map((task, i) => (
                              <li key={i}>
                                <Check size={14} />
                                {task}
                              </li>
                            ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </div>

            </section>


            {/* EDUCATION */}
            <section className="profile-card" id="education">
              <div className="card-heading">
                <h2><GraduationCap /> Təhsil</h2>

                <button
                  className="edit-button"
                  onClick={() => {
                    if (showEducationForm) {
                      closeEducationForm();
                    } else {
                      setEducationForm(emptyEducationForm);
                      setEditingEducationId(null);
                      setShowEducationForm(true);
                    }
                  }}
                >
                  <Plus size={16} />
                  Təhsil əlavə et
                </button>
              </div>

              {showEducationForm && (
                <form className="experience-form" onSubmit={handleSaveEducation}>
                  <div className="form-grid">
                    <div className="form-field">
                      <label>Təhsil müəssisəsi</label>
                      <input
                        type="text"
                        placeholder="Məs: Bakı Dövlət Universiteti"
                        maxLength={150}
                        required
                        value={educationForm.institutionName}
                        onChange={(e) =>
                          setEducationForm({ ...educationForm, institutionName: e.target.value })
                        }
                      />
                    </div>

                    <div className="form-field">
                      <label>Dərəcə</label>
                      <select
                        required
                        value={educationForm.degree}
                        onChange={(e) =>
                          setEducationForm({ ...educationForm, degree: e.target.value })
                        }
                      >
                        <option value="">Seçin</option>
                        {degreeOpts.map((d) => (
                          <option key={d.value} value={d.value}>{d.label}</option>
                        ))}
                      </select>
                    </div>

                    <div className="form-field">
                      <label>İxtisas</label>
                      <input
                        type="text"
                        placeholder="Məs: Marketinq və menecment"
                        maxLength={150}
                        required={Number(educationForm.degree) > 2}
                        value={educationForm.fieldOfStudy}
                        onChange={(e) =>
                          setEducationForm({ ...educationForm, fieldOfStudy: e.target.value })
                        }
                      />
                    </div>

                    <div className="form-field">
                      <label>Başlama ili</label>
                      <input
                        type="number"
                        placeholder="2014"
                        min="1950"
                        max={new Date().getFullYear()}
                        required
                        value={educationForm.startYear}
                        onChange={(e) =>
                          setEducationForm({ ...educationForm, startYear: e.target.value })
                        }
                      />
                    </div>

                    <div className="form-field">
                      <label>Bitmə ili</label>
                      <input
                        type="number"
                        placeholder="2018"
                        min={educationForm.startYear || 1950}
                        required={!educationForm.isCurrent}
                        disabled={educationForm.isCurrent}
                        value={educationForm.endYear}
                        onChange={(e) =>
                          setEducationForm({ ...educationForm, endYear: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <label className="checkbox-field">
                    <input
                      type="checkbox"
                      checked={educationForm.isCurrent}
                      onChange={(e) =>
                        setEducationForm({
                          ...educationForm,
                          isCurrent: e.target.checked,
                          endYear: "",
                        })
                      }
                    />
                    <span>Hazırda burada oxuyuram</span>
                  </label>

                  {educationError && <p className="form-error">{educationError}</p>}

                  <div className="form-actions">
                    <button type="submit" className="save-button" disabled={educationSaving}>
                      <Check size={17} />
                      {educationSaving
                        ? "Yadda saxlanılır..."
                        : editingEducationId
                          ? "Dəyişiklikləri saxla"
                          : "Yadda saxla"}
                    </button>

                    <button type="button" className="cancel-button" onClick={closeEducationForm}>
                      Ləğv et
                    </button>
                  </div>
                </form>
              )}

              <div className="education-list">
                {educations.map((item, index) => (
                  <div className="education-item" key={item.id || index}>
                    <div className="education-icon">
                      <Building2 size={19} />
                    </div>

                    <div className="education-info">
                      <h3>{item.institutionName}</h3>
                      <p>
                        {getDegreeLabel(item.degree)}
                        {item.fieldOfStudy && ` · ${item.fieldOfStudy}`}
                      </p>
                    </div>

                    <span className="education-date">
                      {item.startYear} — {item.isCurrent ? "Hazırda" : item.endYear}
                    </span>

                    <div className="experience-actions">
                      <button
                        type="button"
                        className="edit-button"
                        onClick={() => startEditEducation(item)}
                      >
                        <Pencil size={14} /> Redaktə
                      </button>

                      <button
                        type="button"
                        className="edit-button"
                        onClick={() => handleDeleteEducation(item.id)}
                      >
                        <X size={14} /> Sil
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>



            {/* SKILLS */}
            <section className="profile-card" id="skills">
              <div className="card-heading">
                <h2><Sparkles /> Bacarıqlar</h2>

                {!editingSkills && (
                  <button className="edit-button" onClick={startEditSkills}>
                    <Pencil size={14} />
                    Redaktə et
                  </button>
                )}
              </div>

              {editingSkills ? (
                <div className="skills-edit">
                  <div className="skills-list">
                    {draftSkills.map((skill, index) => (
                      <span className="skill-tag removable" key={index}>
                        {skill.name}
                        <button type="button" onClick={() => removeSkill(index)}>
                          <X size={12} />
                        </button>
                      </span>
                    ))}
                  </div>

                  <input
                    className="skill-input"
                    type="text"
                    placeholder="Bacarıq yazın və Enter basın"
                    maxLength={40}
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        if (skillInput.trim()) addSkill(skillInput);
                      }
                    }}
                  />

                  {suggestions.filter(
                    (s) => !draftSkills.some((d) => d.name.toLowerCase() === s.name.toLowerCase())
                  ).length > 0 && (
                      <div className="skill-suggestions">
                        <span className="suggestions-label">Təkliflər:</span>
                        {suggestions
                          .filter(
                            (s) =>
                              !draftSkills.some(
                                (d) => d.name.toLowerCase() === s.name.toLowerCase()
                              )
                          )
                          .map((s) => (
                            <button
                              type="button"
                              className="skill-suggest-chip"
                              key={s.skillId}
                              onClick={() => addSkill(s.name, s.skillId)}
                            >
                              <Plus size={12} /> {s.name}
                            </button>
                          ))}
                      </div>
                    )}

                  <p className="skills-hint">
                    Ən azı {skillsMeta.min} bacarıq seçin ({draftSkills.length} seçilib)
                  </p>

                  {skillsError && <p className="form-error">{skillsError}</p>}

                  <div className="about-actions">
                    <button className="save-button" onClick={saveSkills} disabled={skillsSaving}>
                      <Check size={17} />
                      {skillsSaving ? "Yadda saxlanılır..." : "Yadda saxla"}
                    </button>
                    <button className="cancel-button" onClick={cancelEditSkills}>
                      Ləğv et
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="skills-list">
                    {skillsList.length === 0 && (
                      <p className="skills-hint">Hələ bacarıq əlavə edilməyib.</p>
                    )}
                    {skillsList.map((skill) => (
                      <span className="skill-tag" key={skill.id}>
                        {skill.name}
                      </span>
                    ))}
                  </div>
                  {skillsError && <p className="form-error">{skillsError}</p>}
                </>
              )}

              {/* <h3 className="language-heading">Dil bilikləri</h3> */}

              {/* <div className="language-list">
                {languagesList.length === 0 && (
                  <p className="skills-hint">Hələ dil əlavə edilməyib.</p>
                )}
                {languagesList.map((lang) => (
                  <div className="language-item" key={lang.id}>
                    <strong>{lang.name}</strong>
                    <div className="language-track">
                      <span style={{ width: `${(lang.level / 7) * 100}%` }}></span>
                    </div>
                    <span className="language-level">{levelLabels[lang.level] || ""}</span>
                  </div>
                ))}
              </div> */}


              {/* {editingSkills ? (
                <div className="language-edit">
                  {draftLanguages.map((lang) => (
                    <div className="language-edit-row" key={lang.languageId}>
                      <strong>{lang.name}</strong>

                      <select
                        value={lang.level}
                        onChange={(e) => changeLanguageLevel(lang.languageId, e.target.value)}
                      >
                        {levelOptions.map((l) => (
                          <option key={l.value} value={l.value}>{l.label}</option>
                        ))}
                      </select>

                      <button type="button" onClick={() => removeLanguage(lang.languageId)}>
                        <X size={14} />
                      </button>
                    </div>
                  ))}

                  <select
                    className="language-add-select"
                    value=""
                    onChange={(e) => addLanguage(e.target.value)}
                  >
                    <option value="">+ Dil əlavə et</option>
                    {languageCatalog
                      .filter((l) => !draftLanguages.some((d) => d.languageId === l.id))
                      .map((l) => (
                        <option key={l.id} value={l.id}>{l.name}</option>
                      ))}
                  </select>
                </div>
              ) : (
                <div className="language-list">
                  {languagesList.length === 0 && (
                    <p className="skills-hint">Hələ dil əlavə edilməyib.</p>
                  )}
                  {languagesList.map((lang) => {
                    const label =
                      levelOptions.find((o) => Number(o.value) === Number(lang.level))?.label || "";
                    const max = Math.max(...levelOptions.map((o) => Number(o.value)), 1);
                    return (
                      <div className="language-item" key={lang.id}>
                        <strong>{lang.name}</strong>
                        <div className="language-track">
                          <span style={{ width: `${(Number(lang.level) / max) * 100}%` }}></span>
                        </div>
                        <span className="language-level">{label}</span>
                      </div>
                    );
                  })}
                </div>
              )} */}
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
                <strong>
                  {profileData?.candidate?.profileCompletionPercent ?? 0}%
                </strong>
              </div>

              <div className="completion-track">
                <span
                  style={{
                    width: `${profileData?.candidate?.profileCompletionPercent ?? 0}%`
                  }}
                ></span>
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
                  {profileData?.email && (
                    <p>
                      <Mail />
                      {profileData.email}
                    </p>
                  )}

                  {profileData?.phone && (
                    <p>
                      <Phone />
                      {profileData.phone}
                    </p>
                  )}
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
