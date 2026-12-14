
// "use client";

// import { useState, useEffect } from "react";
// import { apiRequest } from "@/lib/api";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import {
//     Mail, Phone, Lock, Eye, EyeOff, User, Briefcase,
//     GraduationCap, Wrench, Check, ArrowRight, Globe,
//     Apple, AlertCircle, Smartphone, Clock, LifeBuoy, CheckCircle2,
//     CircleAlert,
//     MapPin,
//     ChevronDown
// } from "lucide-react";

// import "./auth.css";

// export default function Auth({ initialPage = "login" }) {

//     const [page, setPage] = useState(initialPage);
//     // const [method, setMethod] = useState("email");
//     const [method, setMethod] = useState("phone");
//     const [accountType, setAccountType] = useState("Namizəd");

//     const [showPassword, setShowPassword] = useState(false);
//     const [showConfirm, setShowConfirm] = useState(false);

//     const [loginError, setLoginError] = useState(false);
//     const [emailError, setEmailError] = useState(false);

//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");

//     const [firstName, setFirstName] = useState("");
//     const [lastName, setLastName] = useState("");
//     const [phone, setPhone] = useState("");
//     const [finCode, setFinCode] = useState("");
//     const [city, setCity] = useState("Bakı");
//     const [registerEmail, setRegisterEmail] = useState("");
//     const [registerPassword, setRegisterPassword] = useState("");
//     const [confirmPassword, setConfirmPassword] = useState("");

//     const [acceptedTerms, setAcceptedTerms] = useState(false);
//     const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);

//     const [otp, setOtp] = useState(["", "", "", "", "", ""]);
//     const [seconds, setSeconds] = useState(42);
//     // useEffect(() => {
//     //     if (page !== "otp" || seconds <= 0) return;

//     //     const timer = setTimeout(() => {
//     //         setSeconds((prev) => prev - 1);
//     //     }, 1000);

//     //     return () => clearTimeout(timer);
//     // }, [page, seconds]);

//     // Şifrə bərpası
//     useEffect(() => {
//         if (!["otp", "forgot-otp"].includes(page) || seconds <= 0) return;

//         const timer = setTimeout(() => {
//             setSeconds((prev) => prev - 1);
//         }, 1000);

//         return () => clearTimeout(timer);
//     }, [page, seconds]);
//     const [forgotPhone, setForgotPhone] = useState("");
//     const [forgotChallengeId, setForgotChallengeId] = useState("");
//     const [forgotProofToken, setForgotProofToken] = useState("");

//     const [newPassword, setNewPassword] = useState("");
//     const [confirmNewPassword, setConfirmNewPassword] = useState("");

//     const [showNewPassword, setShowNewPassword] = useState(false);
//     const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);

//     const formatPhone = (value) => {
//         const cleanPhone = value.replace(/\D/g, "");

//         if (cleanPhone.startsWith("994")) {
//             return `+${cleanPhone}`;
//         }

//         if (cleanPhone.startsWith("0")) {
//             return `+994${cleanPhone.substring(1)}`;
//         }

//         return `+994${cleanPhone}`;
//     };

//     const [challengeId, setChallengeId] = useState("");
//     const [proofToken, setProofToken] = useState("");
//     const [isLoading, setIsLoading] = useState(false);
//     const [apiError, setApiError] = useState("");

//     const isFirstNameValid = firstName.trim().length >= 2;
//     const isLastNameValid = lastName.trim().length >= 2;

//     const isEmailValid =
//         /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(registerEmail);

//     const showEmailError =
//         registerEmail.length > 0 && !isEmailValid;

//     const accountTypes = [
//         {
//             name: "Namizəd",
//             subtitle: "İş axtarıram",
//             description: "Vakansiyalara müraciət edin, CV-nizi yaradın və kurslarla bacarıqlarınızı artırın.",
//             icon: <User size={25} />
//         },
//         {
//             name: "İşəgötürən",
//             subtitle: "İşçi axtarıram",
//             description: "Elan yerləşdirin, müraciətləri idarə edin və doğru namizədi tez tapın.",
//             icon: <Briefcase size={25} />
//         },
//         {
//             name: "Kurs təşkilatçısı",
//             subtitle: "Kurs/təlim təklif edirəm",
//             description: "Əyani, onlayn canlı və video kurslarınızı bir yerdə təqdim edin və satın.",
//             icon: <GraduationCap size={25} />
//         },
//         {
//             name: "Xidmət göstərən",
//             subtitle: "Xidmət təklif edirəm",
//             description: "Xidmət profilinizi yaradın, sorğular alın və müştəri bazanızı genişləndirin.",
//             icon: <Wrench size={25} />
//         }
//     ];

//     // const login = (e) => {
//     //     e.preventDefault();
//     //     setLoginError(true);
//     // };

//     const login = async (e) => {
//         e.preventDefault();

//         setLoginError(false);
//         setApiError("");

//         // Bu API hazırda yalnız telefonla girişi dəstəkləyir
//         // if (method !== "phone") {
//         //     setApiError("Bu API ilə giriş üçün telefon nömrəsi istifadə edin.");
//         //     return;
//         // }
//         if (method !== "phone") {
//             setLoginError(true);
//             setApiError("Bu API ilə giriş üçün telefon nömrəsi istifadə edin.");
//             return;
//         }

//         if (!email.trim() || !password.trim()) {
//             setApiError("Telefon nömrəsi və şifrə daxil edilməlidir.");
//             return;
//         }

//         setIsLoading(true);

//         try {
//             // Telefon nömrəsini +994 formatına salırıq
//             const cleanPhone = email.replace(/\D/g, "");

//             const formattedPhone = cleanPhone.startsWith("994")
//                 ? `+${cleanPhone}`
//                 : cleanPhone.startsWith("0")
//                     ? `+994${cleanPhone.substring(1)}`
//                     : `+994${cleanPhone}`;

//             // Cihaz üçün unikal ID yaradırıq
//             let deviceId = localStorage.getItem("deviceId");

//             if (!deviceId) {
//                 deviceId = crypto.randomUUID();
//                 localStorage.setItem("deviceId", deviceId);
//             }

//             const result = await apiRequest(
//                 "/api/v1/web/Auth/candidate/login",

//                 {
//                     phone: formattedPhone,
//                     password: password,
//                     device: {
//                         deviceId: deviceId,
//                         platform: 3,
//                         deviceName: "Web Browser",
//                         osVersion: navigator.platform || "Unknown",
//                         appVersion: "1.0.0",
//                         pushToken: ""
//                     }
//                 }

//             );
//             console.log("Token expiry:", {
//                 accessTokenExpiresAtUtc: result?.data?.accessTokenExpiresAtUtc,
//                 refreshTokenExpiresAtUtc: result?.data?.refreshTokenExpiresAtUtc,
//             });
//             console.log("LOGIN RESPONSE:", result);

//             // Backend-dən gələn tokenləri götürürük
//             const accessToken = result?.data?.accessToken;
//             const refreshToken = result?.data?.refreshToken;
//             const user = result?.data?.user;

//             if (!accessToken) {
//                 throw new Error("Giriş tokeni əldə edilmədi.");
//             }

//             // Tokenləri  və istifadəçi məlumatlarını yadda saxlayırıq
//             localStorage.setItem("accessToken", accessToken);

//             if (refreshToken) {
//                 localStorage.setItem("refreshToken", refreshToken);
//             }

//             if (user) {
//                 localStorage.setItem("user", JSON.stringify(user));
//             }

//             alert("Giriş uğurla tamamlandı!");

//             // Əsas səhifəyə keçid
//             window.location.href = "/";

//         } catch (error) {
//             console.error("Login error:", error);

//             setLoginError(true);
//             setApiError(
//                 error.message || "Telefon nömrəsi və ya şifrə yanlışdır."
//             );

//         } finally {
//             setIsLoading(false);
//         }
//     };


//     const register = async (e) => {
//         e.preventDefault();

//         if (
//             !firstName.trim() ||
//             !lastName.trim() ||
//             !phone.trim() ||
//             !finCode.trim() ||
//             !registerEmail.trim() ||
//             !acceptedTerms ||
//             !acceptedPrivacy
//         ) {
//             setEmailError(true);
//             return;
//         }

//         if (!isEmailValid || finCode.trim().length !== 7) {
//             setEmailError(true);
//             return;
//         }

//         setEmailError(false);
//         setApiError("");
//         setIsLoading(true);

//         try {
//             const cleanPhone = phone.replace(/\D/g, "");

//             const formattedPhone = cleanPhone.startsWith("994")
//                 ? `+${cleanPhone}`
//                 : cleanPhone.startsWith("0")
//                     ? `+994${cleanPhone.substring(1)}`
//                     : `+994${cleanPhone}`;

//             const result = await apiRequest(
//                 "/api/v1/web/Auth/candidate/register/start",
//                 {
//                     firstName: firstName.trim(),
//                     lastName: lastName.trim(),
//                     phone: formattedPhone,
//                     finCode: finCode.trim().toUpperCase(),
//                     acceptTerms: true,
//                     preferredLanguage: "az"
//                 }
//             );

//             if (!result?.data?.challengeId) {
//                 throw new Error("Backend challengeId qaytarmadı.");
//             }

//             setChallengeId(result.data.challengeId);
//             setSeconds(result.data.resendAfterSeconds || 42);
//             setOtp(["", "", "", "", "", ""]);
//             setPage("otp");

//         } catch (error) {
//             console.error("Registration error:", error);
//             setApiError(error.message || "Qeydiyyat zamanı xəta baş verdi.");
//         } finally {
//             setIsLoading(false);
//         }
//     };
//     const forgotPassword = async (e) => {
//         e.preventDefault();

//         setApiError("");
//         setIsLoading(true);

//         try {
//             const result = await apiRequest(
//                 "/api/v1/web/Auth/candidate/password/forgot",
//                 {
//                     phone: formatPhone(forgotPhone)
//                 }
//             );

//             if (!result?.data?.challengeId) {
//                 throw new Error("Backend challengeId qaytarmadı.");
//             }

//             setForgotChallengeId(result.data.challengeId);
//             setOtp(["", "", "", "", "", ""]);
//             setSeconds(result.data.resendAfterSeconds || 42);

//             setPage("forgot-otp");

//         } catch (error) {
//             console.error("Forgot password error:", error);
//             setApiError(error.message || "SMS göndərilmədi.");
//         } finally {
//             setIsLoading(false);
//         }
//     };
//     const resendOtp = async () => {
//         if (seconds > 0 || isLoading) return;

//         setApiError("");
//         setIsLoading(true);

//         const isForgot = page === "forgot-otp";

//         try {
//             const endpoint = isForgot
//                 ? "/api/v1/web/Auth/candidate/password/forgot/resend-otp"
//                 : "/api/v1/web/Auth/candidate/register/resend-otp";

//             const currentChallengeId = isForgot
//                 ? forgotChallengeId
//                 : challengeId;

//             if (!currentChallengeId) {
//                 throw new Error("Təsdiq sorğusu tapılmadı.");
//             }
//             console.log("Resend endpoint:", endpoint);
//             console.log("Challenge ID:", currentChallengeId);

//             const result = await apiRequest(endpoint, {
//                 challengeId: currentChallengeId
//             });
//             console.log("Resend response:", result);

//             setOtp(["", "", "", "", "", ""]);

//             // if (isForgot) {
//             //     setForgotChallengeId(result?.data?.challengeId);
//             // } else {
//             //     setChallengeId(result?.data?.challengeId);
//             // }

//             const newChallengeId = result?.data?.challengeId || currentChallengeId;

//             if (isForgot) {
//                 setForgotChallengeId(newChallengeId);
//             } else {
//                 setChallengeId(newChallengeId);
//                 setProofToken("");
//             }

//             setSeconds(result?.data?.resendAfterSeconds || 42);
//         } catch (error) {
//             console.error("Resend OTP error:", error);
//             setApiError(error.message || "Yeni kod göndərilmədi.");
//         } finally {
//             setIsLoading(false);
//         }
//     };
//     const verifyForgotOtp = async () => {
//         const code = otp.join("");

//         if (code.length !== 6) {
//             setApiError("6 rəqəmli təsdiq kodunu daxil edin.");
//             return;
//         }

//         setApiError("");
//         setIsLoading(true);

//         try {
//             const result = await apiRequest(
//                 "/api/v1/web/Auth/candidate/password/forgot/verify-otp",
//                 {
//                     challengeId: forgotChallengeId,
//                     code: code
//                 }
//             );

//             if (!result?.data?.proofToken) {
//                 throw new Error("Backend proofToken qaytarmadı.");
//             }

//             setForgotProofToken(result.data.proofToken);
//             setPage("reset-password");

//         } catch (error) {
//             console.error("Forgot OTP error:", error);
//             setApiError(error.message || "Təsdiq kodu yanlışdır.");
//         } finally {
//             setIsLoading(false);
//         }
//     };

//     const handleOtp = (value, index) => {
//         if (!/^[0-9]?$/.test(value)) return;

//         const updated = [...otp];
//         updated[index] = value;
//         setOtp(updated);

//         if (value && index < 5) {
//             document.getElementById(`otp-${index + 1}`)?.focus();
//         }

//     };
//     const resetPassword = async (e) => {
//         e.preventDefault();

//         if (newPassword.length < 8) {
//             setApiError("Şifrə minimum 8 simvol olmalıdır.");
//             return;
//         }

//         if (newPassword !== confirmNewPassword) {
//             setApiError("Şifrələr eyni deyil.");
//             return;
//         }

//         setApiError("");
//         setIsLoading(true);

//         try {
//             await apiRequest(
//                 "/api/v1/web/Auth/candidate/password/reset",
//                 {
//                     challengeId: forgotChallengeId,
//                     proofToken: forgotProofToken,
//                     newPassword: newPassword,
//                     confirmPassword: confirmNewPassword
//                 }
//             );

//             alert("Şifrəniz uğurla yeniləndi!");

//             setPassword("");
//             setEmail(forgotPhone);
//             setMethod("phone");

//             setForgotPhone("");
//             setForgotChallengeId("");
//             setForgotProofToken("");
//             setNewPassword("");
//             setConfirmNewPassword("");

//             setPage("login");

//         } catch (error) {
//             console.error("Password reset error:", error);
//             setApiError(error.message || "Şifrə yenilənmədi.");
//         } finally {
//             setIsLoading(false);
//         }
//     };
//     const verifyOtp = async () => {
//         const code = otp.join("");

//         if (!proofToken && code.length !== 6) {
//             setApiError("6 rəqəmli təsdiq kodunu daxil edin.");
//             return;
//         }

//         setApiError("");
//         setIsLoading(true);

//         try {
//             // 1. OTP kodunu təsdiqləyirik
//             let token = proofToken;

//             if (!token) {
//                 const result = await apiRequest(
//                     "/api/v1/web/Auth/candidate/register/verify-otp",
//                     {
//                         challengeId: challengeId,
//                         code: code
//                     }
//                 );

//                 if (!result?.data?.proofToken) {
//                     throw new Error("Backend proofToken qaytarmadı.");
//                 }

//                 token = result.data.proofToken;
//                 setProofToken(token);
//             }

//             // 2. Hesabın yaradılmasını tamamlayırıq
//             const completeResult = await apiRequest(
//                 "/api/v1/web/Auth/candidate/register/complete",
//                 {
//                     challengeId: challengeId,
//                     proofToken: token,
//                     password: registerPassword,
//                     confirmPassword: confirmPassword
//                 }
//             );

//             console.log("Qeydiyyat tamamlandı:", completeResult);

//             alert("Giriş uğurla tamamlandı!");("Qeydiyyat təsdiqləndi!");

//             // login formasını hazırlayırıq
//             setEmail(formatPhone(phone));
//             setPassword("");
//             setMethod("phone");
//             setLoginError(false);

//             // qeydiyyatın müvəqqəti məlumatlarını təmizləyirik
//             setChallengeId("");
//             setProofToken("");
//             setOtp(["", "", "", "", "", ""]);
//             setRegisterPassword("");
//             setConfirmPassword("");

//             setPage("login");

//         } catch (error) {
//             console.error("Registration completion error:", error);
//             setApiError(error.message || "Qeydiyyat tamamlanmadı.");
//         } finally {
//             setIsLoading(false);
//         }
//     };

//     const passwordStrength = () => {
//         let score = 0;

//         if (registerPassword.length >= 8) score++;
//         if (/[A-Z]/.test(registerPassword)) score++;
//         if (/[a-z]/.test(registerPassword)) score++;
//         if (/[0-9]/.test(registerPassword)) score++;
//         if (/[^A-Za-z0-9]/.test(registerPassword)) score++;

//         return score;
//     };

//     const strength = passwordStrength();

//     return (
//         <main className="auth-page">
//             <ToastContainer position="top-right" autoClose={3000} />

//             {page === "login" && (

//                 <div className="login-layout">

//                     <section className="auth-left">

//                         <div className="auth-logo"></div>

//                         <div className="login-left-content">
//                             <h1>
//                                 İş, kurs və xidmət — hamısı bir yerdə
//                             </h1>

//                             <p>
//                                 Vakansiyalara müraciət edin, peşəkar
//                                 kurslara qoşulun və etibarlı xidmət
//                                 göstəricilərini tapın.
//                             </p>
//                         </div>

//                         <div className="login-statistics">
//                             <div>
//                                 <strong>24 580</strong>
//                                 <span>aktiv elan</span>
//                             </div>
//                             <div>
//                                 <strong>1 240</strong>
//                                 <span>kurs və təlim</span>
//                             </div>
//                             <div>
//                                 <strong>386</strong>
//                                 <span>təsdiqlənmiş şirkət</span>
//                             </div>
//                         </div>

//                     </section>


//                     <section className="auth-right">

//                         <div className="login-form-wrapper">

//                             <h2>Xoş gəlmisiniz</h2>
//                             <p className="auth-subtitle">
//                                 Davam etmək üçün hesabınıza daxil olun.
//                             </p>

//                             <div className="auth-tabs">
//                                 <button
//                                     className={method === "email" ? "active" : ""}
//                                     onClick={() => {
//                                         setMethod("email");
//                                         setLoginError(false);
//                                     }}
//                                 >
//                                     <Mail size={14} />
//                                     E-poçt
//                                 </button>

//                                 <button
//                                     className={method === "phone" ? "active" : ""}
//                                     onClick={() => {
//                                         setMethod("phone");
//                                         setLoginError(false);
//                                     }}
//                                 >
//                                     <Phone size={14} />
//                                     Telefon
//                                 </button>
//                             </div>
//                             {/* 
//                             {loginError && (
//                                 <div className="login-alert">
//                                     <AlertCircle size={18} />
//                                     <div>
//                                         <strong>Giriş alınmadı</strong>
//                                         <span>
//                                             E-poçt və ya şifrə yanlışdır.
//                                             2 cəhdiniz qalıb.
//                                         </span>
//                                     </div>
//                                 </div>
//                             )} */}
//                             {loginError && (
//                                 <div className="login-alert">
//                                     <AlertCircle size={18} />
//                                     <div>
//                                         <strong>Giriş alınmadı</strong>
//                                         <span>{apiError}</span>
//                                     </div>
//                                 </div>
//                             )}

//                             <form onSubmit={login}>

//                                 <label>
//                                     {method === "email" ? "E-poçt" : "Telefon"}
//                                 </label>

//                                 <div className="auth-input">
//                                     {method === "email"
//                                         ? <Mail size={16} />
//                                         : <Phone size={16} />
//                                     }

//                                     <input
//                                         type={method === "email" ? "email" : "tel"}
//                                         placeholder={
//                                             method === "email"
//                                                 ? "E-poçt ünvanınız"
//                                                 : "+994 50 123 45 67"
//                                         }
//                                         value={email}
//                                         onChange={(e) => setEmail(e.target.value)}
//                                         required
//                                     />
//                                 </div>

//                                 <label>Şifrə</label>

//                                 <div className={`auth-input ${loginError ? "input-error" : ""}`}>
//                                     <Lock size={16} />

//                                     <input
//                                         type={showPassword ? "text" : "password"}
//                                         placeholder="Şifrənizi daxil edin"
//                                         value={password}
//                                         onChange={(e) => setPassword(e.target.value)}
//                                         required
//                                     />

//                                     <button
//                                         type="button"
//                                         className="eye-button"
//                                         onClick={() => setShowPassword(!showPassword)}
//                                     >
//                                         {showPassword
//                                             ? <EyeOff size={16} />
//                                             : <Eye size={16} />
//                                         }
//                                     </button>
//                                 </div>

//                                 {loginError && (
//                                     <span className="field-error">
//                                         <AlertCircle size={13} />
//                                         Şifrə yanlışdır. Yenidən cəhd edin.
//                                     </span>
//                                 )}

//                                 <div className="remember-row">
//                                     <label className="remember-label">
//                                         <input type="checkbox" defaultChecked />
//                                         Məni xatırla
//                                     </label>

//                                     <button
//                                         type="button"
//                                         className="text-link"
//                                         onClick={() => {
//                                             setApiError("");
//                                             setForgotPhone("");
//                                             setPage("forgot");
//                                         }}
//                                     >
//                                         Şifrəni unutdunuz?
//                                     </button>
//                                 </div>

//                                 {/* <button className="auth-submit" type="submit">
//                                     Daxil ol
//                                 </button> */}
//                                 <button
//                                     className="auth-submit"
//                                     type="submit"
//                                     disabled={isLoading}
//                                 >
//                                     {isLoading ? "Giriş edilir..." : "Daxil ol"}
//                                 </button>

//                             </form>

//                             <div className="or-divider">
//                                 <span>və ya</span>
//                             </div>

//                             <div className="social-buttons">
//                                 <button type="button">
//                                     <Globe size={16} />

//                                     Google ilə davam et
//                                 </button>

//                                 <button type="button">
//                                     <Apple size={17} />
//                                     Apple ilə davam et
//                                 </button>
//                             </div>


//                             <p className="auth-bottom-text">
//                                 Hesabınız yoxdur?
//                                 <button
//                                     type="button"
//                                     onClick={() => setPage("account")}
//                                 >
//                                     Qeydiyyatdan keç
//                                 </button>
//                             </p>

//                         </div>

//                     </section>

//                 </div>
//             )}



//             {page === "account" && (

//                 <section className="account-page">

//                     <header className="auth-topbar">
//                         <div className="auth-logo light-logo"></div>

//                         <p>
//                             Artıq hesabınız var?
//                             <button onClick={() => setPage("login")}>
//                                 Daxil olun
//                             </button>
//                         </p>
//                     </header>

//                     <div className="account-content">

//                         <h1>Siz kimsiniz?</h1>

//                         <p className="auth-subtitle">
//                             Hesab növünü seçin – sizə uyğun alətləri və
//                             təklifləri göstərək.
//                         </p>

//                         <div className="account-grid">

//                             {accountTypes.map((item) => (

//                                 <button
//                                     type="button"
//                                     key={item.name}
//                                     className={`account-card ${accountType === item.name ? "selected" : ""
//                                         }`}
//                                     onClick={() => setAccountType(item.name)}
//                                 >

//                                     <div className="account-card-top">

//                                         <div className="account-icon">
//                                             {item.icon}
//                                         </div>

//                                         <span className="account-radio">
//                                             {accountType === item.name && <Check size={15} />}
//                                         </span>

//                                     </div>

//                                     <h3>{item.name}</h3>
//                                     <strong>{item.subtitle}</strong>
//                                     <p>{item.description}</p>

//                                 </button>

//                             ))}

//                         </div>

//                         <button
//                             className="continue-button"
//                             onClick={() => setPage("register")}
//                         >
//                             Davam et
//                             <ArrowRight size={17} />
//                         </button>

//                         <div className="step-progress">
//                             <span> Addım 1 / 2 </span>
//                             <div>
//                                 <i></i>
//                                 <i></i>
//                             </div>
//                         </div>

//                     </div>

//                 </section>
//             )}


//             {page === "register" && (

//                 <div className="register-layout">

//                     <section className="register-left">

//                         <div className="auth-logo"></div>

//                         <div className="register-left-content">

//                             <span className="account-type-badge">
//                                 <User size={13} />
//                                 {accountType}
//                             </span>

//                             <h1>Karyeranıza ilk addımı atın</h1>

//                             <p>
//                                 Pulsuz hesab yaradın və minlərlə vakansiya
//                                 və kurs sizi gözləsin.
//                             </p>

//                             <div className="register-benefits">

//                                 <div>
//                                     <span><Check size={15} /></span>
//                                     <div>
//                                         <strong>Bir kliklə müraciət</strong>
//                                         <p>
//                                             Hazır CV ilə yüzlərlə vakansiyaya
//                                             sürətlə müraciət edin.
//                                         </p>
//                                     </div>
//                                 </div>

//                                 <div>
//                                     <span><Check size={15} /></span>
//                                     <div>
//                                         <strong>Şəxsi vakansiya bildirişləri</strong>
//                                         <p>
//                                             Sahənizə və şəhərinizə uyğun yeni
//                                             elanlardan ilk siz xəbər tutun.
//                                         </p>
//                                     </div>
//                                 </div>

//                                 <div>
//                                     <span><Check size={15} /></span>
//                                     <div>
//                                         <strong>Kurslar və sertifikatlar</strong>
//                                         <p>
//                                             Əyani, onlayn canlı və video kurslarla
//                                             bacarıqlarınızı artırın.
//                                         </p>
//                                     </div>
//                                 </div>

//                                 <div>
//                                     <span><Check size={15} /></span>
//                                     <div>
//                                         <strong>Tam pulsuz</strong>
//                                         <p>
//                                             Namizədlər üçün qeydiyyat və
//                                             müraciət heç bir ödəniş tələb etmir.
//                                         </p>
//                                     </div>
//                                 </div>

//                             </div>

//                         </div>



//                         <div className="register-step-box">

//                             <strong className="steps-title">Addım 2 / 2</strong>

//                             <div className="register-step-item">
//                                 <span className="register-step-circle completed">
//                                     <Check size={14} />
//                                 </span>
//                                 <span>Hesab növü</span>
//                             </div>

//                             <div className="register-step-item">
//                                 <span className="register-step-circle active">2</span>
//                                 <span>Şəxsi məlumatlar</span>
//                             </div>

//                             <div className="register-step-item">
//                                 <span className="register-step-circle pending">3</span>
//                                 <span>Telefon təsdiqi</span>
//                             </div>

//                         </div>

//                     </section>


//                     <section className="register-right">

//                         <div className="register-form-wrapper">

//                             <h2>Hesab yaradın</h2>

//                             <p className="auth-subtitle">
//                                 {accountType} kimi qeydiyyat.
//                                 <button onClick={() => setPage("account")}>
//                                     Növü dəyiş
//                                 </button>
//                             </p>

//                             <form onSubmit={register}>


//                                 <div className="form-two-columns">

//                                     <div className="register-field">
//                                         <label>Ad</label>
//                                         <div className={`register-input ${isFirstNameValid ? "success" : ""}`}>
//                                             <User size={18} />
//                                             <input
//                                                 type="text"
//                                                 placeholder=""
//                                                 value={firstName}
//                                                 onChange={(e) => setFirstName(e.target.value)}
//                                                 required
//                                             />
//                                             {isFirstNameValid && <CheckCircle2 className="success-icon" size={21} />}
//                                         </div>
//                                     </div>

//                                     <div className="register-field">
//                                         <label>Soyad</label>
//                                         <div className={`register-input ${isLastNameValid ? "success" : ""}`}>
//                                             <User size={18} />
//                                             <input
//                                                 type="text"
//                                                 placeholder=""
//                                                 value={lastName}
//                                                 onChange={(e) => setLastName(e.target.value)}
//                                                 required
//                                             />
//                                             {isLastNameValid && <CheckCircle2 className="success-icon" size={21} />}
//                                         </div>
//                                     </div>

//                                     <div className="register-field">
//                                         <label>Mobil nömrə</label>
//                                         <div className="register-input">
//                                             <strong className="phone-prefix">+994</strong>
//                                             <input
//                                                 type="tel"
//                                                 placeholder=""
//                                                 value={phone}
//                                                 onChange={(e) => setPhone(e.target.value)}
//                                                 required
//                                             />
//                                         </div>
//                                     </div>

//                                     <div className="register-field">
//                                         <label>Şəhər</label>
//                                         <div className="register-input">
//                                             <MapPin size={18} />
//                                             <select value={city} onChange={(e) => setCity(e.target.value)}>
//                                                 <option>Bakı</option>
//                                                 <option>Gəncə</option>
//                                                 <option>Sumqayıt</option>
//                                                 <option>Lənkəran</option>
//                                                 <option>Şəki</option>
//                                             </select>
//                                             <ChevronDown size={17} />
//                                         </div>
//                                     </div>

//                                 </div>

//                                 <div className="register-field">
//                                     <label>E-poçt</label>

//                                     <div className={`register-input email-input ${showEmailError ? "error" : ""}`}>
//                                         <Mail size={19} />

//                                         <input
//                                             type="text"
//                                             placeholder="E-poçt ünvanınız"
//                                             value={registerEmail}
//                                             onChange={(e) => setRegisterEmail(e.target.value)}
//                                             required
//                                         />

//                                         {showEmailError && <CircleAlert size={21} className="error-icon" />}
//                                         {isEmailValid && <CheckCircle2 size={21} className="success-icon" />}
//                                     </div>

//                                     {showEmailError && (
//                                         <span className="field-error">
//                                             <CircleAlert size={14} />
//                                             Düzgün e-poçt ünvanı daxil edin (məs. ad@domen.az)
//                                         </span>
//                                     )}
//                                 </div>


//                                 <div className="register-field">
//                                     <label>FIN kod</label>

//                                     <div className="register-input">
//                                         <User size={18} />

//                                         <input
//                                             type="text"
//                                             placeholder="FIN kodunuzu daxil edin"
//                                             value={finCode}
//                                             onChange={(e) =>
//                                                 setFinCode(e.target.value.toUpperCase())
//                                             }
//                                             maxLength={7}
//                                             required
//                                         />
//                                     </div>
//                                 </div>

//                                 <div className="register-field">
//                                     <label>Şifrə</label>

//                                     <div className="register-password">
//                                         <input
//                                             type={showPassword ? "text" : "password"}
//                                             placeholder="Şifrənizi daxil edin"
//                                             value={registerPassword}
//                                             onChange={(e) => setRegisterPassword(e.target.value)}
//                                             required
//                                         />

//                                         <button
//                                             type="button"
//                                             onClick={() => setShowPassword(!showPassword)}
//                                         >
//                                             {showPassword
//                                                 ? <EyeOff size={17} />
//                                                 : <Eye size={17} />
//                                             }
//                                         </button>
//                                     </div>

//                                     <div className="strength-bars">
//                                         {[1, 2, 3, 4].map((item) => (
//                                             <i
//                                                 key={item}
//                                                 className={strength >= item ? "filled" : ""}
//                                             />
//                                         ))}
//                                     </div>

//                                     <span className="strength-text">
//                                         Şifrə gücü: {
//                                             strength <= 1 ? "Zəif" :
//                                                 strength <= 2 ? "Orta" :
//                                                     strength === 3 ? "Yaxşı" : "Güclü"
//                                         }
//                                     </span>

//                                     <div className="password-rules">
//                                         <span className={registerPassword.length >= 8 ? "valid" : ""}>
//                                             <Check size={13} /> Minimum 8 simvol
//                                         </span>
//                                         <span className={/[A-Z]/.test(registerPassword) ? "valid" : ""}>
//                                             <Check size={13} /> Ən azı bir böyük hərf
//                                         </span>
//                                         <span className={/[0-9]/.test(registerPassword) ? "valid" : ""}>
//                                             <Check size={13} /> Ən azı bir rəqəm
//                                         </span>
//                                         <span className={/[^A-Za-z0-9]/.test(registerPassword) ? "valid" : ""}>
//                                             <Check size={13} /> Xüsusi simvol (!@#$)
//                                         </span>
//                                         <span className={/[a-z]/.test(registerPassword) ? "valid" : ""}>
//                                             <Check size={13} /> Ən azı bir kiçik hərf
//                                         </span>
//                                     </div>

//                                 </div>

//                                 <div className="register-field">
//                                     <label>Şifrəni təsdiqlə</label>

//                                     <div className="register-password">
//                                         <input
//                                             type={showConfirm ? "text" : "password"}
//                                             placeholder="Şifrəni təkrar daxil edin"
//                                             value={confirmPassword}
//                                             onChange={(e) => setConfirmPassword(e.target.value)}
//                                             required
//                                         />

//                                         <button
//                                             type="button"
//                                             onClick={() => setShowConfirm(!showConfirm)}
//                                         >
//                                             {showConfirm
//                                                 ? <EyeOff size={17} />
//                                                 : <Eye size={17} />
//                                             }
//                                         </button>
//                                     </div>

//                                     {confirmPassword && confirmPassword !== registerPassword && (
//                                         <span className="field-error">
//                                             Şifrələr eyni deyil.
//                                         </span>
//                                     )}
//                                 </div>

//                                 <div className="terms-list">

//                                     <label>
//                                         <input
//                                             type="checkbox"
//                                             checked={acceptedTerms}
//                                             onChange={(e) => setAcceptedTerms(e.target.checked)}
//                                         />
//                                         <span><b>İstifadə şərtləri</b> ilə razıyam</span>
//                                     </label>

//                                     <label>
//                                         <input
//                                             type="checkbox"
//                                             checked={acceptedPrivacy}
//                                             onChange={(e) => setAcceptedPrivacy(e.target.checked)}
//                                         />
//                                         <span><b>Məxfilik siyasəti</b> ilə tanış oldum və razıyam</span>
//                                     </label>

//                                 </div>
//                                 {apiError && (
//                                     <div className="field-error">
//                                         <AlertCircle size={14} />
//                                         {apiError}
//                                     </div>
//                                 )}
//                                 <button
//                                     type="submit"
//                                     className="auth-submit"
//                                     disabled={isLoading}
//                                 >
//                                     {isLoading ? "Göndərilir..." : "Qeydiyyatdan keç"}
//                                 </button>

//                             </form>

//                             <div className="or-divider">
//                                 <span>və ya</span>
//                             </div>

//                             <div className="social-buttons register-social">
//                                 <button type="button">
//                                     <Globe size={16} />
//                                     Google ilə davam et
//                                 </button>
//                                 <button type="button">
//                                     <Apple size={17} />
//                                     Apple ilə davam et
//                                 </button>
//                             </div>

//                         </div>

//                     </section>

//                 </div>
//             )}



//             {page === "otp" && (

//                 <section className="otp-page">

//                     <header className="otp-header">
//                         <div className="auth-logo light-logo"></div>

//                         <span>
//                             <LifeBuoy size={15} />
//                             Kömək lazımdır?
//                         </span>
//                     </header>

//                     <div className="otp-content">

//                         <div className="otp-card">

//                             <div className="otp-icon">
//                                 <Smartphone size={27} />
//                             </div>

//                             <h2>Telefon nömrənizi təsdiqləyin</h2>

//                             <p>
//                                 {phone || "+994 50 *** ** 67"} nömrəsinə
//                                 göndərilən 6 rəqəmli təsdiq kodunu daxil edin.
//                             </p>

//                             <div className="otp-inputs">

//                                 {otp.map((value, index) => (
//                                     <input
//                                         key={index}
//                                         id={`otp-${index}`}
//                                         type="text"
//                                         inputMode="numeric"
//                                         maxLength="1"
//                                         value={value}
//                                         onChange={(e) => handleOtp(e.target.value, index)}
//                                         onKeyDown={(e) => {
//                                             if (e.key === "Backspace" && !value && index > 0) {
//                                                 document.getElementById(`otp-${index - 1}`)?.focus();
//                                             }
//                                         }}
//                                     />
//                                 ))}

//                             </div>

//                             <div className="otp-timer">
//                                 <Clock size={14} />
//                                 Kodun müddəti:
//                                 <strong>00:{String(seconds).padStart(2, "0")}</strong>
//                             </div>

//                             {apiError && (
//                                 <div className="field-error">
//                                     <AlertCircle size={14} />
//                                     {apiError}
//                                 </div>
//                             )}

//                             <button
//                                 type="button"
//                                 className="auth-submit"
//                                 onClick={verifyOtp}
//                                 disabled={isLoading}
//                             >
//                                 {isLoading ? "Yoxlanılır..." : "Təsdiqlə"}
//                             </button>



//                             <p className="otp-resend">
//                                 Kod gəlmədi?
//                                 <button
//                                     type="button"
//                                     onClick={resendOtp}
//                                     disabled={seconds > 0 || isLoading}
//                                 >
//                                     {seconds > 0
//                                         ? `${seconds} saniyə sonra yenidən göndər`
//                                         : isLoading
//                                             ? "Göndərilir..."
//                                             : "Kodu yenidən göndər"
//                                     }
//                                 </button>
//                             </p>

//                             <button
//                                 className="change-number"
//                                 onClick={() => setPage("register")}
//                             >
//                                 ← Nömrəni dəyiş
//                             </button>

//                         </div>

//                         <p className="otp-footer">
//                             Qeydiyyat tamamlanır — son addım!
//                         </p>

//                     </div>

//                 </section>
//             )}


//             {page === "forgot" && (
//                 <section className="otp-page">
//                     <div className="otp-content">
//                         <div className="otp-card">

//                             <div className="otp-icon">
//                                 <Phone size={27} />
//                             </div>

//                             <h2>Şifrənizi unutmusunuz?</h2>

//                             <p>
//                                 Hesabınıza bağlı telefon nömrəsini daxil edin.
//                                 Sizə təsdiq kodu göndərəcəyik.
//                             </p>

//                             <form onSubmit={forgotPassword}>

//                                 {/* <label>Mobil nömrə</label> */}

//                                 <div className="auth-input">
//                                     <Phone size={16} />

//                                     <input
//                                         type="tel"
//                                         placeholder="+994 50 123 45 67"
//                                         value={forgotPhone}
//                                         onChange={(e) => setForgotPhone(e.target.value)}
//                                         required
//                                     />
//                                 </div>

//                                 {apiError && (
//                                     <div className="field-error">{apiError}</div>
//                                 )}

//                                 <button
//                                     type="submit"
//                                     className="auth-submit"
//                                     disabled={isLoading}
//                                 >
//                                     {isLoading ? "Göndərilir..." : "Kod göndər"}
//                                 </button>

//                             </form>

//                             <button
//                                 className="change-number"
//                                 onClick={() => {
//                                     setApiError("");
//                                     setPage("login");
//                                 }}
//                             >
//                                 ← Girişə qayıt
//                             </button>

//                         </div>
//                     </div>
//                 </section>
//             )}

//             {page === "forgot-otp" && (
//                 <section className="otp-page">
//                     <div className="otp-content">
//                         <div className="otp-card">

//                             <div className="otp-icon">
//                                 <Smartphone size={27} />
//                             </div>

//                             <h2>Təsdiq kodunu daxil edin</h2>

//                             <p>
//                                 {formatPhone(forgotPhone)} nömrəsinə
//                                 göndərilən 6 rəqəmli kodu daxil edin.
//                             </p>

//                             <div className="otp-inputs">
//                                 {otp.map((value, index) => (
//                                     <input
//                                         key={index}
//                                         id={`forgot-otp-${index}`}
//                                         type="text"
//                                         inputMode="numeric"
//                                         maxLength={1}
//                                         value={value}
//                                         onChange={(e) => {
//                                             if (!/^[0-9]?$/.test(e.target.value)) return;

//                                             const updated = [...otp];
//                                             updated[index] = e.target.value;
//                                             setOtp(updated);

//                                             if (e.target.value && index < 5) {
//                                                 document.getElementById(
//                                                     `forgot-otp-${index + 1}`
//                                                 )?.focus();
//                                             }
//                                         }}
//                                         onKeyDown={(e) => {
//                                             if (
//                                                 e.key === "Backspace" &&
//                                                 !value &&
//                                                 index > 0
//                                             ) {
//                                                 document.getElementById(
//                                                     `forgot-otp-${index - 1}`
//                                                 )?.focus();
//                                             }
//                                         }}
//                                     />
//                                 ))}
//                             </div>

//                             <div className="otp-timer">
//                                 <Clock size={14} />
//                                 Kodun müddəti:
//                                 <strong>00:{String(seconds).padStart(2, "0")}</strong>
//                             </div>

//                             {apiError && (
//                                 <div className="field-error">{apiError}</div>
//                             )}

//                             <button
//                                 className="auth-submit"
//                                 onClick={verifyForgotOtp}
//                                 disabled={isLoading}
//                             >
//                                 {isLoading ? "Yoxlanılır..." : "Təsdiqlə"}
//                             </button>

//                             <p className="otp-resend">
//                                 Kod gəlmədi?
//                                 <button
//                                     type="button"
//                                     onClick={resendOtp}
//                                     disabled={seconds > 0 || isLoading}
//                                 >
//                                     {seconds > 0
//                                         ? `${seconds} saniyə sonra yenidən göndər`
//                                         : isLoading
//                                             ? "Göndərilir..."
//                                             : "Kodu yenidən göndər"
//                                     }
//                                 </button>
//                             </p>
//                             <button
//                                 className="change-number"
//                                 onClick={() => setPage("forgot")}
//                             >
//                                 ← Nömrəni dəyiş
//                             </button>

//                         </div>
//                     </div>
//                 </section>
//             )}


//             {page === "reset-password" && (
//                 <section className="otp-page">
//                     <div className="otp-content">
//                         <div className="otp-card">

//                             <div className="otp-icon">
//                                 <Lock size={27} />
//                             </div>

//                             <h2>Yeni şifrə təyin edin</h2>

//                             <p>
//                                 Hesabınız üçün yeni şifrə yaradın.
//                             </p>

//                             <form onSubmit={resetPassword}>

//                                 {/* <label>Yeni şifrə</label> */}

//                                 <div className="auth-input">
//                                     <Lock size={16} />

//                                     <input
//                                         type={showNewPassword ? "text" : "password"}
//                                         placeholder="Yeni şifrəniz"
//                                         value={newPassword}
//                                         onChange={(e) => setNewPassword(e.target.value)}
//                                         required
//                                     />

//                                     <button
//                                         type="button"
//                                         className="eye-button"
//                                         onClick={() => setShowNewPassword(!showNewPassword)}
//                                     >
//                                         {showNewPassword
//                                             ? <EyeOff size={16} />
//                                             : <Eye size={16} />
//                                         }
//                                     </button>
//                                 </div>

//                                 <label>Yeni şifrəni təkrar daxil edin</label>

//                                 <div className="auth-input">
//                                     <Lock size={16} />

//                                     <input
//                                         type={showConfirmNewPassword ? "text" : "password"}
//                                         placeholder="Şifrəni təkrar daxil edin"
//                                         value={confirmNewPassword}
//                                         onChange={(e) => setConfirmNewPassword(e.target.value)}
//                                         required
//                                     />

//                                     <button
//                                         type="button"
//                                         className="eye-button"
//                                         onClick={() => setShowConfirmNewPassword(!showConfirmNewPassword)}
//                                     >
//                                         {showConfirmNewPassword
//                                             ? <EyeOff size={16} />
//                                             : <Eye size={16} />
//                                         }
//                                     </button>
//                                 </div>

//                                 {apiError && (
//                                     <div className="field-error">{apiError}</div>
//                                 )}

//                                 <button
//                                     type="submit"
//                                     className="auth-submit"
//                                     disabled={isLoading}
//                                 >
//                                     {isLoading ? "Yenilənir..." : "Şifrəni yenilə"}
//                                 </button>

//                             </form>

//                         </div>
//                     </div>
//                 </section>
//             )}
//         </main>
//     );
// }






"use client";

import { useState, useEffect } from "react";
import { apiRequest } from "@/lib/api";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
    Mail, Phone, Lock, Eye, EyeOff, User, Briefcase,
    GraduationCap, Wrench, Check, ArrowRight, Globe,
    Apple, AlertCircle, Smartphone, Clock, LifeBuoy, CheckCircle2,
    CircleAlert,
    MapPin,
    ChevronDown
} from "lucide-react";

import "./auth.css";

export default function Auth({ initialPage = "login" }) {

    const [page, setPage] = useState(initialPage);
    // const [method, setMethod] = useState("email");
    const [method, setMethod] = useState("phone");
    const [accountType, setAccountType] = useState("Namizəd");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const [loginError, setLoginError] = useState(false);
    const [emailError, setEmailError] = useState(false);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [phone, setPhone] = useState("");
    const [finCode, setFinCode] = useState("");
    const [city, setCity] = useState("Bakı");
    const [registerEmail, setRegisterEmail] = useState("");
    const [registerPassword, setRegisterPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [acceptedTerms, setAcceptedTerms] = useState(false);
    const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);

    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [seconds, setSeconds] = useState(42);
    // useEffect(() => {
    //     if (page !== "otp" || seconds <= 0) return;

    //     const timer = setTimeout(() => {
    //         setSeconds((prev) => prev - 1);
    //     }, 1000);

    //     return () => clearTimeout(timer);
    // }, [page, seconds]);

    // Şifrə bərpası
    useEffect(() => {
        if (!["otp", "forgot-otp"].includes(page) || seconds <= 0) return;

        const timer = setTimeout(() => {
            setSeconds((prev) => prev - 1);
        }, 1000);

        return () => clearTimeout(timer);
    }, [page, seconds]);
    const [forgotPhone, setForgotPhone] = useState("");
    const [forgotChallengeId, setForgotChallengeId] = useState("");
    const [forgotProofToken, setForgotProofToken] = useState("");

    const [newPassword, setNewPassword] = useState("");
    const [confirmNewPassword, setConfirmNewPassword] = useState("");

    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);

    const formatPhone = (value) => {
        const cleanPhone = value.replace(/\D/g, "");

        if (cleanPhone.startsWith("994")) {
            return `+${cleanPhone}`;
        }

        if (cleanPhone.startsWith("0")) {
            return `+994${cleanPhone.substring(1)}`;
        }

        return `+994${cleanPhone}`;
    };

    const [challengeId, setChallengeId] = useState("");
    const [proofToken, setProofToken] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [apiError, setApiError] = useState("");

    const isFirstNameValid = firstName.trim().length >= 2;
    const isLastNameValid = lastName.trim().length >= 2;

    const isEmailValid =
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(registerEmail);

    const showEmailError =
        registerEmail.length > 0 && !isEmailValid;

    const accountTypes = [
        {
            name: "Namizəd",
            subtitle: "İş axtarıram",
            description: "Vakansiyalara müraciət edin, CV-nizi yaradın və kurslarla bacarıqlarınızı artırın.",
            icon: <User size={25} />
        },
        {
            name: "İşəgötürən",
            subtitle: "İşçi axtarıram",
            description: "Elan yerləşdirin, müraciətləri idarə edin və doğru namizədi tez tapın.",
            icon: <Briefcase size={25} />
        },
        {
            name: "Kurs təşkilatçısı",
            subtitle: "Kurs/təlim təklif edirəm",
            description: "Əyani, onlayn canlı və video kurslarınızı bir yerdə təqdim edin və satın.",
            icon: <GraduationCap size={25} />
        },
        {
            name: "Xidmət göstərən",
            subtitle: "Xidmət təklif edirəm",
            description: "Xidmət profilinizi yaradın, sorğular alın və müştəri bazanızı genişləndirin.",
            icon: <Wrench size={25} />
        }
    ];

    // const login = (e) => {
    //     e.preventDefault();
    //     setLoginError(true);
    // };

    const login = async (e) => {
        e.preventDefault();

        setLoginError(false);
        setApiError("");

        // Bu API hazırda yalnız telefonla girişi dəstəkləyir
        // if (method !== "phone") {
        //     setApiError("Bu API ilə giriş üçün telefon nömrəsi istifadə edin.");
        //     return;
        // }
        if (method !== "phone") {
            setLoginError(true);
            setApiError("Bu API ilə giriş üçün telefon nömrəsi istifadə edin.");
            return;
        }

        if (!email.trim() || !password.trim()) {
            setApiError("Telefon nömrəsi və şifrə daxil edilməlidir.");
            return;
        }

        setIsLoading(true);

        try {
            // Telefon nömrəsini +994 formatına salırıq
            const cleanPhone = email.replace(/\D/g, "");

            const formattedPhone = cleanPhone.startsWith("994")
                ? `+${cleanPhone}`
                : cleanPhone.startsWith("0")
                    ? `+994${cleanPhone.substring(1)}`
                    : `+994${cleanPhone}`;

            // Cihaz üçün unikal ID yaradırıq
            let deviceId = localStorage.getItem("deviceId");

            if (!deviceId) {
                deviceId = crypto.randomUUID();
                localStorage.setItem("deviceId", deviceId);
            }

            const result = await apiRequest(
                "/api/v1/web/Auth/candidate/login",

                {
                    phone: formattedPhone,
                    password: password,
                    device: {
                        deviceId: deviceId,
                        platform: 3,
                        deviceName: "Web Browser",
                        osVersion: navigator.platform || "Unknown",
                        appVersion: "1.0.0",
                        pushToken: ""
                    }
                }

            );
            console.log("Token expiry:", {
                accessTokenExpiresAtUtc: result?.data?.accessTokenExpiresAtUtc,
                refreshTokenExpiresAtUtc: result?.data?.refreshTokenExpiresAtUtc,
            });
            console.log("LOGIN RESPONSE:", result);

            // Backend-dən gələn tokenləri götürürük
            const accessToken = result?.data?.accessToken;
            const refreshToken = result?.data?.refreshToken;
            const user = result?.data?.user;

            if (!accessToken) {
                throw new Error("Giriş tokeni əldə edilmədi.");
            }

            // Tokenləri  və istifadəçi məlumatlarını yadda saxlayırıq
            localStorage.setItem("accessToken", accessToken);

            if (refreshToken) {
                localStorage.setItem("refreshToken", refreshToken);
            }

            if (user) {
                localStorage.setItem("user", JSON.stringify(user));
            }

            toast.success("Giriş uğurla tamamlandı!");

            // toast görünsün deyə 1.5 saniyə sonra əsas səhifəyə keçirik
            setTimeout(() => {
                window.location.href = "/";
            }, 1500);

        } catch (error) {
            console.error("Login error:", error);

            setLoginError(true);
            setApiError(
                error.message || "Telefon nömrəsi və ya şifrə yanlışdır."
            );

        } finally {
            setIsLoading(false);
        }
    };


    const register = async (e) => {
        e.preventDefault();

        if (
            !firstName.trim() ||
            !lastName.trim() ||
            !phone.trim() ||
            !finCode.trim() ||
            !registerEmail.trim() ||
            !acceptedTerms ||
            !acceptedPrivacy
        ) {
            setEmailError(true);
            return;
        }

        if (!isEmailValid || finCode.trim().length !== 7) {
            setEmailError(true);
            return;
        }

        setEmailError(false);
        setApiError("");
        setIsLoading(true);

        try {
            const cleanPhone = phone.replace(/\D/g, "");

            const formattedPhone = cleanPhone.startsWith("994")
                ? `+${cleanPhone}`
                : cleanPhone.startsWith("0")
                    ? `+994${cleanPhone.substring(1)}`
                    : `+994${cleanPhone}`;

            const result = await apiRequest(
                "/api/v1/web/Auth/candidate/register/start",
                {
                    firstName: firstName.trim(),
                    lastName: lastName.trim(),
                    phone: formattedPhone,
                    finCode: finCode.trim().toUpperCase(),
                    acceptTerms: true,
                    preferredLanguage: "az"
                }
            );

            if (!result?.data?.challengeId) {
                throw new Error("Backend challengeId qaytarmadı.");
            }

            setChallengeId(result.data.challengeId);
            setProofToken("");
            setSeconds(result.data.resendAfterSeconds || 42);
            setOtp(["", "", "", "", "", ""]);
            setPage("otp");

        } catch (error) {
            console.error("Registration error:", error);
            setApiError(error.message || "Qeydiyyat zamanı xəta baş verdi.");
        } finally {
            setIsLoading(false);
        }
    };
    const forgotPassword = async (e) => {
        e.preventDefault();

        setApiError("");
        setIsLoading(true);

        try {
            const result = await apiRequest(
                "/api/v1/web/Auth/candidate/password/forgot",
                {
                    phone: formatPhone(forgotPhone)
                }
            );

            if (!result?.data?.challengeId) {
                throw new Error("Backend challengeId qaytarmadı.");
            }

            setForgotChallengeId(result.data.challengeId);
            setOtp(["", "", "", "", "", ""]);
            setSeconds(result.data.resendAfterSeconds || 42);

            setPage("forgot-otp");

        } catch (error) {
            console.error("Forgot password error:", error);
            setApiError(error.message || "SMS göndərilmədi.");
        } finally {
            setIsLoading(false);
        }
    };
    const resendOtp = async () => {
        if (seconds > 0 || isLoading) return;

        setApiError("");
        setIsLoading(true);

        const isForgot = page === "forgot-otp";

        try {
            const endpoint = isForgot
                ? "/api/v1/web/Auth/candidate/password/forgot/resend-otp"
                : "/api/v1/web/Auth/candidate/register/resend-otp";

            const currentChallengeId = isForgot
                ? forgotChallengeId
                : challengeId;

            if (!currentChallengeId) {
                throw new Error("Təsdiq sorğusu tapılmadı.");
            }
            console.log("Resend endpoint:", endpoint);
            console.log("Challenge ID:", currentChallengeId);

            const result = await apiRequest(endpoint, {
                challengeId: currentChallengeId
            });
            console.log("Resend response:", result);

            setOtp(["", "", "", "", "", ""]);

            // Backend yeni challengeId qaytarmasa, köhnəsi saxlanılır
            const newChallengeId = result?.data?.challengeId || currentChallengeId;

            if (isForgot) {
                setForgotChallengeId(newChallengeId);
            } else {
                setChallengeId(newChallengeId);
                setProofToken("");
            }

            toast.success("Yeni kod göndərildi");
            setSeconds(result?.data?.resendAfterSeconds || 42);
        } catch (error) {
            console.error("Resend OTP error:", error);
            setApiError(error.message || "Yeni kod göndərilmədi.");
        } finally {
            setIsLoading(false);
        }
    };
    const verifyForgotOtp = async () => {
        const code = otp.join("");

        if (code.length !== 6) {
            setApiError("6 rəqəmli təsdiq kodunu daxil edin.");
            return;
        }

        setApiError("");
        setIsLoading(true);

        try {
            const result = await apiRequest(
                "/api/v1/web/Auth/candidate/password/forgot/verify-otp",
                {
                    challengeId: forgotChallengeId,
                    code: code
                }
            );

            if (!result?.data?.proofToken) {
                throw new Error("Backend proofToken qaytarmadı.");
            }

            setForgotProofToken(result.data.proofToken);
            setPage("reset-password");

        } catch (error) {
            console.error("Forgot OTP error:", error);
            setApiError(error.message || "Təsdiq kodu yanlışdır.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleOtp = (value, index) => {
        if (!/^[0-9]?$/.test(value)) return;

        const updated = [...otp];
        updated[index] = value;
        setOtp(updated);

        if (value && index < 5) {
            document.getElementById(`otp-${index + 1}`)?.focus();
        }

    };
    const resetPassword = async (e) => {
        e.preventDefault();

        if (newPassword.length < 8) {
            setApiError("Şifrə minimum 8 simvol olmalıdır.");
            return;
        }

        if (newPassword !== confirmNewPassword) {
            setApiError("Şifrələr eyni deyil.");
            return;
        }

        setApiError("");
        setIsLoading(true);

        try {
            await apiRequest(
                "/api/v1/web/Auth/candidate/password/reset",
                {
                    challengeId: forgotChallengeId,
                    proofToken: forgotProofToken,
                    newPassword: newPassword,
                    confirmPassword: confirmNewPassword
                }
            );

            toast.success("Şifrəniz uğurla yeniləndi!");

            setPassword("");
            setEmail(forgotPhone);
            setMethod("phone");

            setForgotPhone("");
            setForgotChallengeId("");
            setForgotProofToken("");
            setNewPassword("");
            setConfirmNewPassword("");

            setPage("login");

        } catch (error) {
            console.error("Password reset error:", error);
            setApiError(error.message || "Şifrə yenilənmədi.");
        } finally {
            setIsLoading(false);
        }
    };
    const verifyOtp = async () => {
        const code = otp.join("");

        if (!proofToken && code.length !== 6) {
            setApiError("6 rəqəmli təsdiq kodunu daxil edin.");
            return;
        }

        setApiError("");
        setIsLoading(true);

        try {
            // 1. OTP kodunu təsdiqləyirik
            let token = proofToken;

            if (!token) {
                const result = await apiRequest(
                    "/api/v1/web/Auth/candidate/register/verify-otp",
                    {
                        challengeId: challengeId,
                        code: code
                    }
                );

                if (!result?.data?.proofToken) {
                    throw new Error("Backend proofToken qaytarmadı.");
                }

                token = result.data.proofToken;
                setProofToken(token);
            }

            // 2. Hesabın yaradılmasını tamamlayırıq
            const completeResult = await apiRequest(
                "/api/v1/web/Auth/candidate/register/complete",
                {
                    challengeId: challengeId,
                    proofToken: token,
                    password: registerPassword,
                    confirmPassword: confirmPassword
                }
            );

            console.log("Qeydiyyat tamamlandı:", completeResult);

            toast.success("Qeydiyyat təsdiqləndi!");

            setEmail(formatPhone(phone));
            setPassword("");
            setMethod("phone");
            setLoginError(false);

            setChallengeId("");
            setProofToken("");
            setOtp(["", "", "", "", "", ""]);
            setRegisterPassword("");
            setConfirmPassword("");

            setPage("login");

        } catch (error) {
            console.error("Registration completion error:", error);
            setApiError(error.message || "Qeydiyyat tamamlanmadı.");
        } finally {
            setIsLoading(false);
        }
    };

    const passwordStrength = () => {
        let score = 0;

        if (registerPassword.length >= 8) score++;
        if (/[A-Z]/.test(registerPassword)) score++;
        if (/[a-z]/.test(registerPassword)) score++;
        if (/[0-9]/.test(registerPassword)) score++;
        if (/[^A-Za-z0-9]/.test(registerPassword)) score++;

        return score;
    };

    const strength = passwordStrength();

    return (
        <main className="auth-page">

            <ToastContainer position="top-right" autoClose={3000} />

            {page === "login" && (

                <div className="login-layout">

                    <section className="auth-left">

                        <div className="auth-logo"></div>

                        <div className="login-left-content">
                            <h1>
                                İş, kurs və xidmət — hamısı bir yerdə
                            </h1>

                            <p>
                                Vakansiyalara müraciət edin, peşəkar
                                kurslara qoşulun və etibarlı xidmət
                                göstəricilərini tapın.
                            </p>
                        </div>

                        <div className="login-statistics">
                            <div>
                                <strong>24 580</strong>
                                <span>aktiv elan</span>
                            </div>
                            <div>
                                <strong>1 240</strong>
                                <span>kurs və təlim</span>
                            </div>
                            <div>
                                <strong>386</strong>
                                <span>təsdiqlənmiş şirkət</span>
                            </div>
                        </div>

                    </section>


                    <section className="auth-right">

                        <div className="login-form-wrapper">

                            <h2>Xoş gəlmisiniz</h2>
                            <p className="auth-subtitle">
                                Davam etmək üçün hesabınıza daxil olun.
                            </p>

                            <div className="auth-tabs">
                                <button
                                    className={method === "email" ? "active" : ""}
                                    onClick={() => {
                                        setMethod("email");
                                        setLoginError(false);
                                    }}
                                >
                                    <Mail size={14} />
                                    E-poçt
                                </button>

                                <button
                                    className={method === "phone" ? "active" : ""}
                                    onClick={() => {
                                        setMethod("phone");
                                        setLoginError(false);
                                    }}
                                >
                                    <Phone size={14} />
                                    Telefon
                                </button>
                            </div>
                            {/* 
                            {loginError && (
                                <div className="login-alert">
                                    <AlertCircle size={18} />
                                    <div>
                                        <strong>Giriş alınmadı</strong>
                                        <span>
                                            E-poçt və ya şifrə yanlışdır.
                                            2 cəhdiniz qalıb.
                                        </span>
                                    </div>
                                </div>
                            )} */}
                            {loginError && (
                                <div className="login-alert">
                                    <AlertCircle size={18} />
                                    <div>
                                        <strong>Giriş alınmadı</strong>
                                        <span>{apiError}</span>
                                    </div>
                                </div>
                            )}

                            <form onSubmit={login}>

                                <label>
                                    {method === "email" ? "E-poçt" : "Telefon"}
                                </label>

                                <div className="auth-input">
                                    {method === "email"
                                        ? <Mail size={16} />
                                        : <Phone size={16} />
                                    }

                                    <input
                                        type={method === "email" ? "email" : "tel"}
                                        placeholder={
                                            method === "email"
                                                ? "E-poçt ünvanınız"
                                                : "+994 50 123 45 67"
                                        }
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>

                                <label>Şifrə</label>

                                <div className={`auth-input ${loginError ? "input-error" : ""}`}>
                                    <Lock size={16} />

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Şifrənizi daxil edin"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="eye-button"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword
                                            ? <EyeOff size={16} />
                                            : <Eye size={16} />
                                        }
                                    </button>
                                </div>

                                {loginError && (
                                    <span className="field-error">
                                        <AlertCircle size={13} />
                                        Şifrə yanlışdır. Yenidən cəhd edin.
                                    </span>
                                )}

                                <div className="remember-row">
                                    <label className="remember-label">
                                        <input type="checkbox" defaultChecked />
                                        Məni xatırla
                                    </label>

                                    <button
                                        type="button"
                                        className="text-link"
                                        onClick={() => {
                                            setApiError("");
                                            setForgotPhone("");
                                            setPage("forgot");
                                        }}
                                    >
                                        Şifrəni unutdunuz?
                                    </button>
                                </div>

                                {/* <button className="auth-submit" type="submit">
                                    Daxil ol
                                </button> */}
                                <button
                                    className="auth-submit"
                                    type="submit"
                                    disabled={isLoading}
                                >
                                    {isLoading ? "Giriş edilir..." : "Daxil ol"}
                                </button>

                            </form>

                            <div className="or-divider">
                                <span>və ya</span>
                            </div>

                            <div className="social-buttons">
                                <button type="button">
                                    <Globe size={16} />

                                    Google ilə davam et
                                </button>

                                <button type="button">
                                    <Apple size={17} />
                                    Apple ilə davam et
                                </button>
                            </div>


                            <p className="auth-bottom-text">
                                Hesabınız yoxdur?
                                <button
                                    type="button"
                                    onClick={() => setPage("account")}
                                >
                                    Qeydiyyatdan keç
                                </button>
                            </p>

                        </div>

                    </section>

                </div>
            )}



            {page === "account" && (

                <section className="account-page">

                    <header className="auth-topbar">
                        <div className="auth-logo light-logo"></div>

                        <p>
                            Artıq hesabınız var?
                            <button onClick={() => setPage("login")}>
                                Daxil olun
                            </button>
                        </p>
                    </header>

                    <div className="account-content">

                        <h1>Siz kimsiniz?</h1>

                        <p className="auth-subtitle">
                            Hesab növünü seçin – sizə uyğun alətləri və
                            təklifləri göstərək.
                        </p>

                        <div className="account-grid">

                            {accountTypes.map((item) => (

                                <button
                                    type="button"
                                    key={item.name}
                                    className={`account-card ${accountType === item.name ? "selected" : ""
                                        }`}
                                    onClick={() => setAccountType(item.name)}
                                >

                                    <div className="account-card-top">

                                        <div className="account-icon">
                                            {item.icon}
                                        </div>

                                        <span className="account-radio">
                                            {accountType === item.name && <Check size={15} />}
                                        </span>

                                    </div>

                                    <h3>{item.name}</h3>
                                    <strong>{item.subtitle}</strong>
                                    <p>{item.description}</p>

                                </button>

                            ))}

                        </div>

                        <button
                            className="continue-button"
                            onClick={() => setPage("register")}
                        >
                            Davam et
                            <ArrowRight size={17} />
                        </button>

                        <div className="step-progress">
                            <span> Addım 1 / 2 </span>
                            <div>
                                <i></i>
                                <i></i>
                            </div>
                        </div>

                    </div>

                </section>
            )}


            {page === "register" && (

                <div className="register-layout">

                    <section className="register-left">

                        <div className="auth-logo"></div>

                        <div className="register-left-content">

                            <span className="account-type-badge">
                                <User size={13} />
                                {accountType}
                            </span>

                            <h1>Karyeranıza ilk addımı atın</h1>

                            <p>
                                Pulsuz hesab yaradın və minlərlə vakansiya
                                və kurs sizi gözləsin.
                            </p>

                            <div className="register-benefits">

                                <div>
                                    <span><Check size={15} /></span>
                                    <div>
                                        <strong>Bir kliklə müraciət</strong>
                                        <p>
                                            Hazır CV ilə yüzlərlə vakansiyaya
                                            sürətlə müraciət edin.
                                        </p>
                                    </div>
                                </div>

                                <div>
                                    <span><Check size={15} /></span>
                                    <div>
                                        <strong>Şəxsi vakansiya bildirişləri</strong>
                                        <p>
                                            Sahənizə və şəhərinizə uyğun yeni
                                            elanlardan ilk siz xəbər tutun.
                                        </p>
                                    </div>
                                </div>

                                <div>
                                    <span><Check size={15} /></span>
                                    <div>
                                        <strong>Kurslar və sertifikatlar</strong>
                                        <p>
                                            Əyani, onlayn canlı və video kurslarla
                                            bacarıqlarınızı artırın.
                                        </p>
                                    </div>
                                </div>

                                <div>
                                    <span><Check size={15} /></span>
                                    <div>
                                        <strong>Tam pulsuz</strong>
                                        <p>
                                            Namizədlər üçün qeydiyyat və
                                            müraciət heç bir ödəniş tələb etmir.
                                        </p>
                                    </div>
                                </div>

                            </div>

                        </div>



                        <div className="register-step-box">

                            <strong className="steps-title">Addım 2 / 2</strong>

                            <div className="register-step-item">
                                <span className="register-step-circle completed">
                                    <Check size={14} />
                                </span>
                                <span>Hesab növü</span>
                            </div>

                            <div className="register-step-item">
                                <span className="register-step-circle active">2</span>
                                <span>Şəxsi məlumatlar</span>
                            </div>

                            <div className="register-step-item">
                                <span className="register-step-circle pending">3</span>
                                <span>Telefon təsdiqi</span>
                            </div>

                        </div>

                    </section>


                    <section className="register-right">

                        <div className="register-form-wrapper">

                            <h2>Hesab yaradın</h2>

                            <p className="auth-subtitle">
                                {accountType} kimi qeydiyyat.
                                <button onClick={() => setPage("account")}>
                                    Növü dəyiş
                                </button>
                            </p>

                            <form onSubmit={register}>


                                <div className="form-two-columns">

                                    <div className="register-field">
                                        <label>Ad</label>
                                        <div className={`register-input ${isFirstNameValid ? "success" : ""}`}>
                                            <User size={18} />
                                            <input
                                                type="text"
                                                placeholder=""
                                                value={firstName}
                                                onChange={(e) => setFirstName(e.target.value)}
                                                required
                                            />
                                            {isFirstNameValid && <CheckCircle2 className="success-icon" size={21} />}
                                        </div>
                                    </div>

                                    <div className="register-field">
                                        <label>Soyad</label>
                                        <div className={`register-input ${isLastNameValid ? "success" : ""}`}>
                                            <User size={18} />
                                            <input
                                                type="text"
                                                placeholder=""
                                                value={lastName}
                                                onChange={(e) => setLastName(e.target.value)}
                                                required
                                            />
                                            {isLastNameValid && <CheckCircle2 className="success-icon" size={21} />}
                                        </div>
                                    </div>

                                    <div className="register-field">
                                        <label>Mobil nömrə</label>
                                        <div className="register-input">
                                            <strong className="phone-prefix">+994</strong>
                                            <input
                                                type="tel"
                                                placeholder=""
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="register-field">
                                        <label>Şəhər</label>
                                        <div className="register-input">
                                            <MapPin size={18} />
                                            <select value={city} onChange={(e) => setCity(e.target.value)}>
                                                <option>Bakı</option>
                                                <option>Gəncə</option>
                                                <option>Sumqayıt</option>
                                                <option>Lənkəran</option>
                                                <option>Şəki</option>
                                            </select>
                                            <ChevronDown size={17} />
                                        </div>
                                    </div>

                                </div>

                                <div className="register-field">
                                    <label>E-poçt</label>

                                    <div className={`register-input email-input ${showEmailError ? "error" : ""}`}>
                                        <Mail size={19} />

                                        <input
                                            type="text"
                                            placeholder="E-poçt ünvanınız"
                                            value={registerEmail}
                                            onChange={(e) => setRegisterEmail(e.target.value)}
                                            required
                                        />

                                        {showEmailError && <CircleAlert size={21} className="error-icon" />}
                                        {isEmailValid && <CheckCircle2 size={21} className="success-icon" />}
                                    </div>

                                    {showEmailError && (
                                        <span className="field-error">
                                            <CircleAlert size={14} />
                                            Düzgün e-poçt ünvanı daxil edin (məs. ad@domen.az)
                                        </span>
                                    )}
                                </div>


                                <div className="register-field">
                                    <label>FIN kod</label>

                                    <div className="register-input">
                                        <User size={18} />

                                        <input
                                            type="text"
                                            placeholder="FIN kodunuzu daxil edin"
                                            value={finCode}
                                            onChange={(e) =>
                                                setFinCode(e.target.value.toUpperCase())
                                            }
                                            maxLength={7}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="register-field">
                                    <label>Şifrə</label>

                                    <div className="register-password">
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            placeholder="Şifrənizi daxil edin"
                                            value={registerPassword}
                                            onChange={(e) => setRegisterPassword(e.target.value)}
                                            required
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                        >
                                            {showPassword
                                                ? <EyeOff size={17} />
                                                : <Eye size={17} />
                                            }
                                        </button>
                                    </div>

                                    <div className="strength-bars">
                                        {[1, 2, 3, 4].map((item) => (
                                            <i
                                                key={item}
                                                className={strength >= item ? "filled" : ""}
                                            />
                                        ))}
                                    </div>

                                    <span className="strength-text">
                                        Şifrə gücü: {
                                            strength <= 1 ? "Zəif" :
                                                strength <= 2 ? "Orta" :
                                                    strength === 3 ? "Yaxşı" : "Güclü"
                                        }
                                    </span>

                                    <div className="password-rules">
                                        <span className={registerPassword.length >= 8 ? "valid" : ""}>
                                            <Check size={13} /> Minimum 8 simvol
                                        </span>
                                        <span className={/[A-Z]/.test(registerPassword) ? "valid" : ""}>
                                            <Check size={13} /> Ən azı bir böyük hərf
                                        </span>
                                        <span className={/[0-9]/.test(registerPassword) ? "valid" : ""}>
                                            <Check size={13} /> Ən azı bir rəqəm
                                        </span>
                                        <span className={/[^A-Za-z0-9]/.test(registerPassword) ? "valid" : ""}>
                                            <Check size={13} /> Xüsusi simvol (!@#$)
                                        </span>
                                        <span className={/[a-z]/.test(registerPassword) ? "valid" : ""}>
                                            <Check size={13} /> Ən azı bir kiçik hərf
                                        </span>
                                    </div>

                                </div>

                                <div className="register-field">
                                    <label>Şifrəni təsdiqlə</label>

                                    <div className="register-password">
                                        <input
                                            type={showConfirm ? "text" : "password"}
                                            placeholder="Şifrəni təkrar daxil edin"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            required
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowConfirm(!showConfirm)}
                                        >
                                            {showConfirm
                                                ? <EyeOff size={17} />
                                                : <Eye size={17} />
                                            }
                                        </button>
                                    </div>

                                    {confirmPassword && confirmPassword !== registerPassword && (
                                        <span className="field-error">
                                            Şifrələr eyni deyil.
                                        </span>
                                    )}
                                </div>

                                <div className="terms-list">

                                    <label>
                                        <input
                                            type="checkbox"
                                            checked={acceptedTerms}
                                            onChange={(e) => setAcceptedTerms(e.target.checked)}
                                        />
                                        <span><b>İstifadə şərtləri</b> ilə razıyam</span>
                                    </label>

                                    <label>
                                        <input
                                            type="checkbox"
                                            checked={acceptedPrivacy}
                                            onChange={(e) => setAcceptedPrivacy(e.target.checked)}
                                        />
                                        <span><b>Məxfilik siyasəti</b> ilə tanış oldum və razıyam</span>
                                    </label>

                                </div>
                                {apiError && (
                                    <div className="field-error">
                                        <AlertCircle size={14} />
                                        {apiError}
                                    </div>
                                )}
                                <button
                                    type="submit"
                                    className="auth-submit"
                                    disabled={isLoading}
                                >
                                    {isLoading ? "Göndərilir..." : "Qeydiyyatdan keç"}
                                </button>

                            </form>

                            <div className="or-divider">
                                <span>və ya</span>
                            </div>

                            <div className="social-buttons register-social">
                                <button type="button">
                                    <Globe size={16} />
                                    Google ilə davam et
                                </button>
                                <button type="button">
                                    <Apple size={17} />
                                    Apple ilə davam et
                                </button>
                            </div>

                        </div>

                    </section>

                </div>
            )}



            {page === "otp" && (

                <section className="otp-page">

                    <header className="otp-header">
                        <div className="auth-logo light-logo"></div>

                        <span>
                            <LifeBuoy size={15} />
                            Kömək lazımdır?
                        </span>
                    </header>

                    <div className="otp-content">

                        <div className="otp-card">

                            <div className="otp-icon">
                                <Smartphone size={27} />
                            </div>

                            <h2>Telefon nömrənizi təsdiqləyin</h2>

                            <p>
                                {phone || "+994 50 *** ** 67"} nömrəsinə
                                göndərilən 6 rəqəmli təsdiq kodunu daxil edin.
                            </p>

                            <div className="otp-inputs">

                                {otp.map((value, index) => (
                                    <input
                                        key={index}
                                        id={`otp-${index}`}
                                        type="text"
                                        inputMode="numeric"
                                        maxLength="1"
                                        value={value}
                                        onChange={(e) => handleOtp(e.target.value, index)}
                                        onKeyDown={(e) => {
                                            if (e.key === "Backspace" && !value && index > 0) {
                                                document.getElementById(`otp-${index - 1}`)?.focus();
                                            }
                                        }}
                                    />
                                ))}

                            </div>

                            <div className="otp-timer">
                                <Clock size={14} />
                                Kodun müddəti:
                                <strong>00:{String(seconds).padStart(2, "0")}</strong>
                            </div>

                            {apiError && (
                                <div className="field-error">
                                    <AlertCircle size={14} />
                                    {apiError}
                                </div>
                            )}

                            <button
                                type="button"
                                className="auth-submit"
                                onClick={verifyOtp}
                                disabled={isLoading}
                            >
                                {isLoading ? "Yoxlanılır..." : "Təsdiqlə"}
                            </button>



                            <p className="otp-resend">
                                Kod gəlmədi?
                                <button
                                    type="button"
                                    onClick={resendOtp}
                                    disabled={seconds > 0 || isLoading}
                                >
                                    {seconds > 0
                                        ? `${seconds} saniyə sonra yenidən göndər`
                                        : isLoading
                                            ? "Göndərilir..."
                                            : "Kodu yenidən göndər"
                                    }
                                </button>
                            </p>

                            <button
                                className="change-number"
                                onClick={() => setPage("register")}
                            >
                                ← Nömrəni dəyiş
                            </button>

                        </div>

                        <p className="otp-footer">
                            Qeydiyyat tamamlanır — son addım!
                        </p>

                    </div>

                </section>
            )}


            {page === "forgot" && (
                <section className="otp-page">
                    <div className="otp-content">
                        <div className="otp-card">

                            <div className="otp-icon">
                                <Phone size={27} />
                            </div>

                            <h2>Şifrənizi unutmusunuz?</h2>

                            <p>
                                Hesabınıza bağlı telefon nömrəsini daxil edin.
                                Sizə təsdiq kodu göndərəcəyik.
                            </p>

                            <form onSubmit={forgotPassword}>

                                {/* <label>Mobil nömrə</label> */}

                                <div className="auth-input">
                                    <Phone size={16} />

                                    <input
                                        type="tel"
                                        placeholder="+994 50 123 45 67"
                                        value={forgotPhone}
                                        onChange={(e) => setForgotPhone(e.target.value)}
                                        required
                                    />
                                </div>

                                {apiError && (
                                    <div className="field-error">{apiError}</div>
                                )}

                                <button
                                    type="submit"
                                    className="auth-submit"
                                    disabled={isLoading}
                                >
                                    {isLoading ? "Göndərilir..." : "Kod göndər"}
                                </button>

                            </form>

                            <button
                                className="change-number"
                                onClick={() => {
                                    setApiError("");
                                    setPage("login");
                                }}
                            >
                                ← Girişə qayıt
                            </button>

                        </div>
                    </div>
                </section>
            )}

            {page === "forgot-otp" && (
                <section className="otp-page">
                    <div className="otp-content">
                        <div className="otp-card">

                            <div className="otp-icon">
                                <Smartphone size={27} />
                            </div>

                            <h2>Təsdiq kodunu daxil edin</h2>

                            <p>
                                {formatPhone(forgotPhone)} nömrəsinə
                                göndərilən 6 rəqəmli kodu daxil edin.
                            </p>

                            <div className="otp-inputs">
                                {otp.map((value, index) => (
                                    <input
                                        key={index}
                                        id={`forgot-otp-${index}`}
                                        type="text"
                                        inputMode="numeric"
                                        maxLength={1}
                                        value={value}
                                        onChange={(e) => {
                                            if (!/^[0-9]?$/.test(e.target.value)) return;

                                            const updated = [...otp];
                                            updated[index] = e.target.value;
                                            setOtp(updated);

                                            if (e.target.value && index < 5) {
                                                document.getElementById(
                                                    `forgot-otp-${index + 1}`
                                                )?.focus();
                                            }
                                        }}
                                        onKeyDown={(e) => {
                                            if (
                                                e.key === "Backspace" &&
                                                !value &&
                                                index > 0
                                            ) {
                                                document.getElementById(
                                                    `forgot-otp-${index - 1}`
                                                )?.focus();
                                            }
                                        }}
                                    />
                                ))}
                            </div>

                            <div className="otp-timer">
                                <Clock size={14} />
                                Kodun müddəti:
                                <strong>00:{String(seconds).padStart(2, "0")}</strong>
                            </div>

                            {apiError && (
                                <div className="field-error">{apiError}</div>
                            )}

                            <button
                                className="auth-submit"
                                onClick={verifyForgotOtp}
                                disabled={isLoading}
                            >
                                {isLoading ? "Yoxlanılır..." : "Təsdiqlə"}
                            </button>

                            <p className="otp-resend">
                                Kod gəlmədi?
                                <button
                                    type="button"
                                    onClick={resendOtp}
                                    disabled={seconds > 0 || isLoading}
                                >
                                    {seconds > 0
                                        ? `${seconds} saniyə sonra yenidən göndər`
                                        : isLoading
                                            ? "Göndərilir..."
                                            : "Kodu yenidən göndər"
                                    }
                                </button>
                            </p>
                            <button
                                className="change-number"
                                onClick={() => setPage("forgot")}
                            >
                                ← Nömrəni dəyiş
                            </button>

                        </div>
                    </div>
                </section>
            )}


            {page === "reset-password" && (
                <section className="otp-page">
                    <div className="otp-content">
                        <div className="otp-card">

                            <div className="otp-icon">
                                <Lock size={27} />
                            </div>

                            <h2>Yeni şifrə təyin edin</h2>

                            <p>
                                Hesabınız üçün yeni şifrə yaradın.
                            </p>

                            <form onSubmit={resetPassword}>

                                {/* <label>Yeni şifrə</label> */}

                                <div className="auth-input">
                                    <Lock size={16} />

                                    <input
                                        type={showNewPassword ? "text" : "password"}
                                        placeholder="Yeni şifrəniz"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="eye-button"
                                        onClick={() => setShowNewPassword(!showNewPassword)}
                                    >
                                        {showNewPassword
                                            ? <EyeOff size={16} />
                                            : <Eye size={16} />
                                        }
                                    </button>
                                </div>

                                <label>Yeni şifrəni təkrar daxil edin</label>

                                <div className="auth-input">
                                    <Lock size={16} />

                                    <input
                                        type={showConfirmNewPassword ? "text" : "password"}
                                        placeholder="Şifrəni təkrar daxil edin"
                                        value={confirmNewPassword}
                                        onChange={(e) => setConfirmNewPassword(e.target.value)}
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="eye-button"
                                        onClick={() => setShowConfirmNewPassword(!showConfirmNewPassword)}
                                    >
                                        {showConfirmNewPassword
                                            ? <EyeOff size={16} />
                                            : <Eye size={16} />
                                        }
                                    </button>
                                </div>

                                {apiError && (
                                    <div className="field-error">{apiError}</div>
                                )}

                                <button
                                    type="submit"
                                    className="auth-submit"
                                    disabled={isLoading}
                                >
                                    {isLoading ? "Yenilənir..." : "Şifrəni yenilə"}
                                </button>

                            </form>

                        </div>
                    </div>
                </section>
            )}
        </main>
    );
}
