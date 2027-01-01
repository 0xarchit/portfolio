import '../index.css';
import './globals.css';
import { ReCaptchaProvider } from '@/components/ReCaptchaProvider';
import { SessionTracker } from '@/components/SessionTracker';
import { WebMcpProvider } from '@/components/WebMcpProvider';
import { Inter, Manrope } from 'next/font/google';

const bodyFont = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
});

const headingFont = Manrope({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-heading',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode; 
}) {
  return (
    <html lang="en" className={`overflow-x-hidden ${bodyFont.variable} ${headingFont.variable}`}>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="title" content="0xArchit | Archit Jain | The Developer" />
        <meta name="description" content="Hi, I'm Archit Jain, aka '0xArchit', a programmer and student in India. I love exploring and learning new Tech. Currently I am learning MERN Stack, Python and Ai Implementation, Cyber Security, Ethical Hacking, and many more. By keeping my self diverse in tech field and following my passion. I am a self-taught programmer. I enjoys reading business, stock and crypto market news in free time." />
        <meta name="keywords" content="0xarchit, 0xArchit, Archit Jain, ArchitJain, Programmer, Coder, Technologist, Archit The Developer, Archit Jain The Developer" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />
        <meta name="revisit-after" content="1 days" />
        <meta name="author" content="0xArchit" />
        <meta name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="bingbot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <link rel="icon" href="/0xarchit.ico" sizes="any" />
        <link rel="icon" type="image/png" href="/0xarchit.png" />
        <link rel="preload" href="/custom_cur.webp" as="image" type="image/webp" />
        <link rel="preconnect" href="https://files.0xarchit.is-a.dev" />
        <link rel="llms-txt" href="/llms.txt" type="text/markdown" />
        <link rel="ai-catalog" href="/.well-known/ai-catalog.json" type="application/ai-catalog+json" />
        <link rel="ard" href="/.well-known/ard.json" type="application/ai-catalog+json" />
        <title>0xArchit | Archit Jain | The Developer</title>
      </head>
      <body className="bg-gradient-to-br from-[#0A192F] via-[#112240] to-[#0A192F] text-[#E6F1FF] overflow-x-hidden min-h-screen min-w-full">
        <ReCaptchaProvider captchaKey={process.env.CAPTCHA_KEY}>
            <SessionTracker />
            <WebMcpProvider />
            {children}
        </ReCaptchaProvider>
      </body>
    </html>
  );
}
