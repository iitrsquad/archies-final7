import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menu - Archies Restro | Food, Drinks & Cocktails",
  description:
    "Explore our menu of delicious food, refreshing drinks, and signature cocktails. Budget-friendly options for IIT Roorkee students.",
  keywords: [
    "Archies Restro menu",
    "restaurant menu Roorkee",
    "food near IIT Roorkee",
    "drinks Roorkee",
  ],
  openGraph: {
    title: "Menu - Archies Restro",
    description:
      "Explore our menu of delicious food, refreshing drinks, and signature cocktails.",
    type: "website",
  },
};

export default function MenuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
