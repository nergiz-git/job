
"use client";

import { useEffect, useState } from "react";
import "./server-error.css";

export default function ServerError({ reset }) {
  const [errorDate, setErrorDate] = useState("");

  useEffect(() => {
    const now = new Date();

    const date = new Intl.DateTimeFormat("az-AZ", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
      timeZone: "Asia/Baku",
    }).format(now);

    setErrorDate(date + " (UTC+4)");
  }, []);

  return (
    <main className="server-error-page">

      <div className="server-error-content">

        {/* Xəbərdarlıq ikonu */}
        <div className="server-error-icon">
          <svg
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M32 8L5 54H59L32 8Z"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path
              d="M32 23V37"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle
              cx="32"
              cy="46"
              r="2.5"
              fill="currentColor"
            />
          </svg>
        </div>

        {/* 500 */}
        <h1 className="server-error-number">
          500
        </h1>

        {/* Başlıq */}
        <h2 className="server-error-title">
          Nəsə səhv getdi
        </h2>

        {/* Açıqlama */}
        <p className="server-error-description">
          Serverimizdə gözlənilməz xəta baş verdi.
          Komandamız problemi artıq araşdırır.
          Bir neçə dəqiqə sonra yenidən cəhd edin.
        </p>

        {/* Düymələr */}
        <div className="server-error-buttons">

          <button
            className="server-error-primary"
            onClick={() => reset()}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20 11A8 8 0 0 0 6.3 5.3L4 8"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M4 4V8H8"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M4 13A8 8 0 0 0 17.7 18.7L20 16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M20 20V16H16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            Səhifəni yenilə
          </button>

          <a
            href="/contact"
            className="server-error-secondary"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M21 11.5A8.5 8.5 0 0 1 12.5 20
                A8.4 8.4 0 0 1 8 18.7L3 20L4.3 15.5
                A8.4 8.4 0 0 1 3.5 11.5
                A8.5 8.5 0 0 1 12 3
                A8.5 8.5 0 0 1 21 11.5Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>

            Dəstəyə yaz
          </a>

        </div>

        {/* Xəta kodu və tarix */}
        <div className="server-error-details">

          <strong>
            Xəta kodu: ERR_500_7F3A21
          </strong>

          <span>
            {errorDate || " "}
          </span>

        </div>

        {/* Sistem statusu */}
        <a
          href="https://status.venta.az"
          target="_blank"
          rel="noopener noreferrer"
          className="server-error-status"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2 12H5L8 5L12 19L15 9L17 12H22"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          Sistem statusuna bax – status.venta.az
        </a>

      </div>

    </main>
  );
}
