"use client";

import styles from "./page.module.css";
import Link from "next/link";
import VideoGrid from "../../../../components/VideoGrid/VideoGrid.js";

const videos = [
  {
    title: "Winter ሓጋይ / ክረምት",
    url: "https://www.youtube.com/watch?v=B4nUrOkN7xY",
    thumbnail: "https://i.ytimg.com/vi/B4nUrOkN7xY/maxresdefault.jpg",
    duration: "36:36",
  },
  {
    title: "Schedule ናይ ግዘ ሰሌዳ / መርሐግብር",
    url: "https://www.youtube.com/watch?v=ENov3NE4WiM",
    thumbnail: "https://i.ytimg.com/vi/ENov3NE4WiM/maxresdefault.jpg",
    duration: "40:18",
  },
    {
    title: "Chores ገዛኣዮ / የቤት ውስጥ ሥራዎች",
    url: "https://www.youtube.com/watch?v=iWrHSFWTxkA",
    thumbnail: "https://i.ytimg.com/vi/iWrHSFWTxkA/maxresdefault.jpg",
    duration: "51:11",
  },
    {
    title: "Food ምግቢ / ምግብ",
    url: "https://www.youtube.com/watch?v=NN0-V9oa7wg",
    thumbnail: "https://i.ytimg.com/vi/NN0-V9oa7wg/maxresdefault.jpg",
    duration: "38:13",
  },
    {
    title: "Family ስድራ",
    url: "https://www.youtube.com/watch?v=4aTXUwniJP8",
    thumbnail: "https://i.ytimg.com/vi/4aTXUwniJP8/maxresdefault.jpg",
    duration: "46:55",
  },
];

export default function RussianASLPage() {
  return (
    <div className={styles.container}>
      <Link href="/learn-asl/tigrinya-amharic" className={styles.backLink}>
        ← Back to ASL Classes
      </Link>

      <h1 className={styles.title}>
        ASL Videos in Tigrinya and Amharic | ናይ ኣሜሪካ ናይ ምልክት ቋንቋ ቪድዮታት ብትግርኛን
        ኣምሓርኛን | የአሜሪካ የምልክት ቋንቋ ቪዲዮዎች በትግሪኛ እና በአማርኛ
      </h1>

      <p className={styles.subtitle}>
        American Sign Language lessons taught through Tigrinya and Amharic for
        families with Deaf or hard of hearing children.
      </p>

      <p className={styles.subtitle}>
        ትምህርቲ ቋንቋ ምልክት ኣሜሪካ ብትግርኛን ኣምሓርኛን ንጸማማት ወይ ጽንኩር መስምዒ ቆልዑ ዘለዎም ስድራ ቤት
        ትምህርቲ።{" "}
      </p>

      <p className={styles.subtitle}>
        መስማት የተሳናቸው ወይም የመስማት ችግር ያለባቸው ልጆች ላሏቸው ቤተሰቦች በትግርኛ እና በአማርኛ የአሜሪካ
        የምልክት ቋንቋ ትምህርቶች ይሰጣሉ።{" "}
      </p>

      <VideoGrid videos={videos} />
    </div>
  );
}