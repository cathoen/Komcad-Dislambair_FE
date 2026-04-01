import { redirect } from "@sveltejs/kit";

export const load = async ({ cookies }) => {
  cookies.delete("token", { path: "/" });
  cookies.delete("userID", { path: "/" });
  cookies.delete("userRole", { path: "/" });

  throw redirect(302, "/login");
};
