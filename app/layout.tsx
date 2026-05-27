import "./globals.css";
import { headers } from "next/headers";
import { CartProvider } from "@/context/CartContext";
import { UserProvider } from "@/context/UserContext";
import { AuthProvider } from "@/context/AuthContext";
import { defaultLocale, locales, type Locale } from "@/lib/i18n/config";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const requestHeaders = await headers();
  const raw = requestHeaders.get("x-locale");
  const lang: Locale = (locales as readonly string[]).includes(raw || "")
    ? (raw as Locale)
    : defaultLocale;

  return (
    <html lang={lang}>
      <body>
        <UserProvider>
          <AuthProvider>
            <CartProvider>{children}</CartProvider>
          </AuthProvider>
        </UserProvider>
      </body>
    </html>
  );
}
