"use client";

import styles from "./page.module.css";
import WorkshopCard from "../../../../components/WorkshopCard/WorkshopCard";
import Link from "next/link";

import { useState } from "react";
import WorkshopCategories from "../../../../components/WorkshopCategories/WorkshopCategories";

const workshops = [
  { title: "Mexican Sign Language Course", ceu: 0.425, price: 63, category: "latin-america", link: "https://www.zeffy.com/en-US/ticketing/mexican-sign-language-course", image: "/IUclasses/LSM.png" },
  { title: "Chinese Sign Language", ceu: 0.475, price: 67, category: "asia", link: "https://www.zeffy.com/en-US/ticketing/chinese-sign-language-course", image: "/IUclasses/CSL.png" },
  { title: "Vietnamese Sign Language", ceu: 0.35, price: 57, category: "asia", link: "https://www.zeffy.com/en-US/ticketing/vietnamese-sign-language-course", image: "/IUclasses/HCMCSL.png" },
  { title: "Argentine Sign Language", ceu: 0.35, price: 57, category: "latin-america", link: "https://www.zeffy.com/en-US/ticketing/argentine-sign-language-course", image: "/IUclasses/LSA.png" },
  { title: "Spanish Sign Language", ceu: 0.325, price: 55, category: "europe", link: "https://www.zeffy.com/en-US/ticketing/spanish-sign-language-course", image: "/IUclasses/LSE.png" },
  { title: "Korean Sign Language", ceu: 0.5, price: 69, category: "asia", link: "https://www.zeffy.com/en-US/ticketing/korean-sign-language-course", image: "/IUclasses/KSL.png" },
  { title: "French Sign Language", ceu: 0.325, price: 55, category: "europe", link: "https://www.zeffy.com/en-US/ticketing/french-sign-language-course", image: "/IUclasses/FSL.png" },
  { title: "Nepali Sign Language", ceu: 0.325, price: 55, category: "asia", link: "https://www.zeffy.com/en-US/ticketing/nepali-sign-language-course", image: "/IUclasses/NeSL.png" },
  { title: "Kenyan Sign Language", ceu: 0.325, price: 55, category: "africa", link: "https://www.zeffy.com/en-US/ticketing/kenyan-sign-language-course", image: "/IUclasses/LAK.png" },
  { title: "Israeli Sign Language", ceu: 0.325, price: 55, category: "europe", link: "https://www.zeffy.com/en-US/ticketing/israli-sign-language-course", image: "/IUclasses/ISL.png" },
  { title: "German Sign Language", ceu: 0.375, price: 59, category: "europe", link: "https://www.zeffy.com/en-US/ticketing/german-sign-language-course", image: "/IUclasses/DGS.png" },
  { title: "Ugandan Sign Language", ceu: 0.375, price: 59, category: "africa", link: "https://www.zeffy.com/en-US/ticketing/ugandan-sign-language-course", image: "/IUclasses/USL.png" },
  { title: "South African Sign Language", ceu: 0.35, price: 57, category: "africa", link: "https://www.zeffy.com/en-US/ticketing/south-african-sign-language-course", image: "/IUclasses/SASL.png" },
  { title: "Zimbabwean Sign Language", ceu: 0.35, price: 57, category: "africa", link: "https://www.zeffy.com/en-US/ticketing/zimbabwean-sign-language-course", image: "/IUclasses/ZSL.png" },
  { title: "French Belgian Sign Language", ceu: 0.3, price: 53, category: "europe", link: "https://www.zeffy.com/en-US/ticketing/french-belgian-sign-language-course", image: "/IUclasses/FBSL.png" },
  { title: "Namibian Sign Language", ceu: 0.475, price: 67, category: "africa", link: "https://www.zeffy.com/en-US/ticketing/namibian-sign-language-course", image: "/IUclasses/NSL.png" },
  { title: "Maltese Sign Language", ceu: 0.325, price: 55, category: "europe", link: "https://www.zeffy.com/en-US/ticketing/maltese-sign-language-course", image: "/IUclasses/MSL.png" },
];

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "ceu-desc", label: "CEUs: High to Low" },
  { value: "ceu-asc", label: "CEUs: Low to High" },
];

export default function AsyncIntersign() {
  const [selected, setSelected] = useState("all");
  const [sortBy, setSortBy] = useState("featured");

  const filtered =
    selected === "all"
      ? workshops
      : workshops.filter((w) => w.category === selected);

  // Copy before sorting so the featured order in `workshops` is never changed.
  // Ties keep the featured order because Array.prototype.sort is stable.
  const sorted =
    sortBy === "ceu-desc"
      ? [...filtered].sort((a, b) => b.ceu - a.ceu)
      : sortBy === "ceu-asc"
      ? [...filtered].sort((a, b) => a.ceu - b.ceu)
      : filtered;

  return (
    <div className={styles.container}>
      <Link href="/store#async" className={styles.backLink}>
        ← Back to Store Page
      </Link>
      <h1 className={styles.title}>Intersign University Async Workshops (CEUs)</h1>

      <WorkshopCategories selected={selected} setSelected={setSelected} type="intersign" />

      <div className={styles.sortBar}>
        <label htmlFor="sort-workshops" className={styles.sortLabel}>
          Sort by
        </label>
        <select
          id="sort-workshops"
          className={styles.sortSelect}
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          {sortOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.grid}>
        {sorted.map((w) => (
          <WorkshopCard key={w.title} workshop={w} />
        ))}
      </div>
    </div>
  );
}