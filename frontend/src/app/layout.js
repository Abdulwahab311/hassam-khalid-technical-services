import "./globals.css";

export const metadata = {
  title: "Hassam Khalid Technical Services LLC | Dubai HVAC, MEP & Civil Contractor",
  description:
    "Dubai-based technical contracting company specializing in HVAC, electromechanical, plumbing, civil & fit-out works. Call +971 52 394 1786.",
  keywords: [
    "Hassam Khalid Technical Services",
    "Dubai HVAC contractor",
    "MEP Dubai",
    "Chilled Water Installation",
    "Electromechanical Services UAE",
    "Plumbing Dubai",
    "Civil Contracting Dubai",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
