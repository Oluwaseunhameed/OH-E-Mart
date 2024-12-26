import { withAuth } from "next-auth/middleware"

export default withAuth({
  pages: { signIn: "/login" },
  async authorize(credentials) {
    console.log("Middleware invoked:", credentials);
  },
});

// export const config = {
//   matcher: ["/dashboard/:path*", "/profile/:path*"],
// };

export const config = {
  matcher: ["/dashboard/:path*", "/profile/:path*", "/products/:path*", "/category/:path*"],
};