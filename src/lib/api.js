

// const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

// export async function apiRequest(endpoint, data) {
//     if (!API_BASE_URL) {
//         throw new Error("API URL təyin edilməyib.");
//     }

//     const response = await fetch(
//         `${API_BASE_URL}${endpoint}`,
//         {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json",
//             },
//             body: JSON.stringify(data),
//         }
//     );

//     const text = await response.text();

//     let result;

//     try {
//         result = text ? JSON.parse(text) : null;
//     } catch {
//         result = text;
//     }

//     if (!response.ok) {
//         const message =
//             typeof result === "object" && result !== null
//                 ? result.message || result.title
//                 : result;

//         throw new Error(
//             message || `Server xətası: ${response.status}`
//         );
//     }

//     return result;
// }



// export async function refreshTokens() {
//     const oldRefreshToken = localStorage.getItem("refreshToken");

//     if (!oldRefreshToken) {
//         throw new Error("Refresh token tapılmadı.");
//     }

//     const result = await apiRequest(
//         "/api/v1/web/Auth/refresh",
//         {
//             refreshToken: oldRefreshToken
//         }
//     );

//     const data = result?.data;

//     if (!data?.accessToken || !data?.refreshToken) {
//         throw new Error("Yeni tokenlər əldə edilmədi.");
//     }

//     // Hər iki tokeni yenilə
//     localStorage.setItem("accessToken", data.accessToken);
//     localStorage.setItem("refreshToken", data.refreshToken);

//     // İstifadəçi məlumatı da yenilənibsə saxla
//     if (data.user) {
//         localStorage.setItem("user", JSON.stringify(data.user));
//     }

//     return data;
// }






const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

let refreshPromise = null;

// Server cavabını JSON-a çevirir
async function parseResponse(response) {
    const text = await response.text();

    let result;

    try {
        result = text ? JSON.parse(text) : null;
    } catch {
        result = text;
    }

    if (!response.ok) {
        const message =
            typeof result === "object" && result !== null
                ? result.message || result.title
                : result;

        throw new Error(
            message || `Server xətası: ${response.status}`
        );
    }

    return result;
}

// Refresh uğursuz olarsa istifadəçi məlumatlarını təmizləyir
function clearAuthData() {
    if (typeof window === "undefined") return;

    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
}

// Refresh token ilə yeni tokenlər əldə edir
async function performRefresh() {
    if (typeof window === "undefined") {
        throw new Error("Refresh yalnız brauzerdə mümkündür.");
    }

    const oldRefreshToken = localStorage.getItem("refreshToken");

    if (!oldRefreshToken) {
        throw new Error("Refresh token tapılmadı.");
    }

    const response = await fetch(
        `${API_BASE_URL}/api/v1/web/Auth/refresh`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                refreshToken: oldRefreshToken,
            }),
        }
    );

    const result = await parseResponse(response);
    const data = result?.data;

    if (!data?.accessToken || !data?.refreshToken) {
        throw new Error("Yeni tokenlər əldə edilmədi.");
    }

    // Köhnə tokenləri dərhal yeniləri ilə əvəz edirik
    localStorage.setItem("accessToken", data.accessToken);
    localStorage.setItem("refreshToken", data.refreshToken);

    if (data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
    }

    return data;
}

// Eyni anda yalnız bir refresh sorğusu göndərilir
export async function refreshTokens() {
    if (!refreshPromise) {
        refreshPromise = performRefresh()
            .catch((error) => {
                clearAuthData();
                throw error;
            })
            .finally(() => {
                refreshPromise = null;
            });
    }

    return refreshPromise;
}

// Əsas API sorğusu
// export async function apiRequest(endpoint, data) {
//     if (!API_BASE_URL) {
//         throw new Error("API URL təyin edilməyib.");
//     }

//     const isAuthEndpoint = endpoint.includes("/Auth/");
//     const isRefreshEndpoint = endpoint.includes("/Auth/refresh");

//     const sendRequest = async (retry = false) => {
//         const accessToken =
//             typeof window !== "undefined"
//                 ? localStorage.getItem("accessToken")
//                 : null;

//         const headers = {
//             "Content-Type": "application/json",
//         };

//         if (accessToken) {
//             headers.Authorization = `Bearer ${accessToken}`;
//         }

//         const response = await fetch(
//             `${API_BASE_URL}${endpoint}`,
//             {
//                 method: "POST",
//                 headers,
//                 body: JSON.stringify(data),
//             }
//         );

//         // Access tokenin vaxtı bitibsə avtomatik yenilə
//         if (
//             response.status === 401 &&
//             !retry &&
//             !isAuthEndpoint &&
//             !isRefreshEndpoint &&
//             typeof window !== "undefined" &&
//             localStorage.getItem("refreshToken")
//         ) {
//             await refreshTokens();

//             // Yeni access token ilə əvvəlki sorğunu təkrar göndər
//             return sendRequest(true);
//         }

//         return parseResponse(response);
//     };

//     return sendRequest();
// }





export async function apiRequest(endpoint, data, method = "POST") {
    if (!API_BASE_URL) {
        throw new Error("API URL təyin edilməyib.");
    }

    const isAuthEndpoint = endpoint.includes("/Auth/");
    const isRefreshEndpoint = endpoint.includes("/Auth/refresh");

    const sendRequest = async (retry = false) => {
        const accessToken =
            typeof window !== "undefined"
                ? localStorage.getItem("accessToken")
                : null;

        const headers = {
            "Content-Type": "application/json",
        };

        if (accessToken) {
            headers.Authorization = `Bearer ${accessToken}`;
        }

        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method,
            headers,
            ...(data !== undefined ? {
                body: JSON.stringify(data)
            } : {}),
        });

        if (
            response.status === 401 &&
            !retry &&
            !isAuthEndpoint &&
            !isRefreshEndpoint &&
            typeof window !== "undefined" &&
            localStorage.getItem("refreshToken")
        ) {
            await refreshTokens();
            return sendRequest(true);
        }

        return parseResponse(response);
    };

    return sendRequest();
}
