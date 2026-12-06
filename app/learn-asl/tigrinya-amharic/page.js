// import Image from "next/image";
// import classes from "./page.module.css";
// import Link from "next/link";

// export default function Ayudar() {
//   return (
//     <>
//       <h2 className={classes.section}>Tigrinya & Amharic </h2>
//       <header className={classes.header}>
//         {/* Row 1 */}
//         <div className={classes.subheading}>
//           <h1>
//               Recorded Classes
//           </h1>
//           <p>
//             You can watch our classes in Tigrinya and Amharic {" "}
//             <Link
//               href={
//                 "https://www.youtube.com/playlist?list=PLAsRcYXV-4XBKy4WYwgf8WfladjtYa38X"
//               }
//             >
              
//               here.
//             </Link>{" "}
      
//           </p>
//         </div>
//                 <div className={classes.imageContainer}>
//           <Image
//             src="/images/classes2.png"
//             alt="classes"
//             width={200}
//             height={200}
//           />
//         </div>
//       </header>
//     </>
//   );
// }

import Image from "next/image";
import classes from "./page.module.css";
import Link from "next/link";

import DictionaryFlashcards from "../../../components/dictionaryFlashcards/DictionaryFlashcards";
import dictionary from "../../data/hands-united-dictionary.json";

export default function Ayudar() {
  return (
    <div className="theme-ti">

      <h2 className={classes.section}>
        ትግሪኛ | አማርኛ
        <br />
        <span className={classes.subheading}>Tigrinya and Amharic</span>
      </h2>

      <header className={classes.header}>

        {/* Recorded Classes */}
        <div className={classes.hero}>

          <h1>
            ዝተቐድሑ ክፍልታት | የተመዘገቡ ክፍሎች
            <br />
            <span className={classes.subheading}>Recorded Classes</span>
          </h1>

          <p>
            ትምህርትና ብትግርኛን ኣምሓርኛን {" "}
            <Link href="/learn-asl/tigrinya-amharic/videos">
              ኣብዚ 
            </Link> ተኸታተሉ።
            <br />
            ትምህርቶቻችንን በትግርኛ እና በአማርኛ {" "}
            <Link href="/learn-asl/tigrinya-amharic/videos">
              እዚህ 
            </Link> ይመልከቱ።
            <br />
            <span className={classes.subheading}>
              You can watch our classes in Tigrinya and Amharic{" "}
              <Link href="/learn-asl/tigrinya-amharic/videos">
                here
              </Link>.
            </span>
          </p>

        </div>

        <div className={classes.imageContainer}>
          <Image
            src="/images/classes2.png"
            alt="Classes"
            width={200}
            height={200}
          />
        </div>

      </header>

    </div>
  );
}