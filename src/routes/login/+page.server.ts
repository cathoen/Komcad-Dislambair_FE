import { env } from "$env/dynamic/private";
import { fail } from "@sveltejs/kit";
import type { Actions } from "./$types";

export const actions: Actions = {
    login: async ({ request, fetch, cookies }) => {
        const formData = await request.formData();

        const email = formData.get("email");
        const password = formData.get("password");

        const queryParams = new URLSearchParams({ email: email as string, password: password as string });

        try {
            const result = await fetch(`${env.BASE_URL}/login?${queryParams}`, { 
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
            });

            const result_json = await result.json();

            if (result.status !== 200) { 
                return fail(result.status, { message: result_json.message });
            }
            
            if (!result_json || !result_json.token || !result_json.userID || !result_json.userRole) {
                return fail(500, { message: "Data tidak valid dari server." });
            }     

            const { token, userID, userRole } = result_json;
            
            cookies.set("token", token, {
                path: "/",
                httpOnly: false,
                secure: false,
                maxAge: 60 * 60 * 8, // 8 jam
                sameSite: "strict",
            });

            cookies.set("userID", userID.toString(), {
                path: "/",
                httpOnly: false,
                secure: false,
                maxAge: 60 * 60 * 8,
                sameSite: "strict",
            });

            cookies.set("userRole", userRole, {
                path: "/",
                httpOnly: false,
                secure: false,
                maxAge: 60 * 60 * 8,
                sameSite: "strict",
            });

            // console.log("Login berhasil:", { token, userID, userRole });

            return { token, userID, userRole }; 
        } catch (error) {
            console.error("Login error:", error);
            return fail(500, { message: "Internal Server Error" });
        }
    },

    register: async () => {
        console.log("register belum jalan");
    },
};
