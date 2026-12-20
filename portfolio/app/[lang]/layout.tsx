import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "../design.css";
import "../archive.css";

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  return (
    <html
      lang={(await params).lang}
      data-theme="dark" suppressHydrationWarning
    >
      <body><script dangerouslySetInnerHTML={{__html:"if(document.cookie.split('; ').includes('theme=light'))document.documentElement.dataset.theme='light';document.cookie='lang='+location.pathname.split('/')[1]+';Path=/;Max-Age=31536000;SameSite=Lax'"}} />{children}</body>
    </html>
  );
}
