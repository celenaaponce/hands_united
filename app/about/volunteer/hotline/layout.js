// Keeps the advocate tool out of search results.
export const metadata = {
  title: "Hotline Call Guide | Hands United",
  robots: { index: false, follow: false },
};

export default function HotlineGuideLayout({ children }) {
  return children;
}