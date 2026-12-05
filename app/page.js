import Link from "next/link";
import Image from "next/image";
import AroundTheWorld from "public/images/aroundtheworld.png";
import AroundTheWorldLA from "public/images/AroundtheWordLatinAmerica.png";
import logo from "./icon.png";
import classes from "./page.module.css";
import TPT from "public/images/tpt.png";
import ICE from "public/images/ICEcomm.png";
import LSCLevel1 from "public/images/LSC1.png";
import LSMLevel1 from "public/classflyers/LSM clases.png";


import {
  Clock,
  Handshake,
  Scale,
  Globe2,
  FileCheck2,
  BookOpen,
  MonitorPlay,
  Search,
  Smartphone,
  IdCard,
  UsersRound,
  GraduationCap,
  CarFront,
  Mail,
} from "lucide-react";
import iphone from "public/images/iphone.png";
import android from "public/images/android.png";
import Hotline from "public/classflyers/hotline.jpg";
import PermitASL from "public/classflyers/permit-asl.png";
import SpanishASL from "public/classflyers/ASLSpanishclass.jpeg";

export default function Home() {
  return (
    <>
      <header className={classes.header}>
        <div className={classes.slideshow}>
          <Image
            className={classes.hideOnMobile}
            src={logo}
            width={300}
            height={300}
            alt="manos unidas logo"
          />
        </div>
        <div>
          <div className={classes.hero}>
            <h1>Hands United</h1>
            <p>
              Supporting immigrant families with children who are Deaf or hard
              of hearing to connect and grow with their child.
            </p>
          </div>
          <div className={classes.cta}>
            <a href="https://manosunidasor.org/">Ver en español</a>
            <Link href="/programs">Our Programs</Link>
            <Link href="/membership">🤝 Join Membership</Link>
          </div>
        </div>
      </header>
      <main className={classes.main}>
        {/* =======================
    FEATURED NEW DICTIONARIES
======================= */}
        <section className={classes.dictionaryPromo} id="featured-dictionaries">
          <div className={classes.dictionaryPromoContent}>
            <div className={classes.dictionaryPromoText}>
              <span className={classes.dictionaryPromoBadge}>NEW RESOURCE</span>

              <h2>New Haitian Creole–ASL–English Dictionaries!</h2>

              <p className={classes.dictionaryPromoLead}>
                Give Haitian families the signs they need at home.
              </p>

              <p>
                Explore our new Family and Food dictionaries, featuring
                culturally matched Deaf language models, Haitian Creole
                voiceovers, and more than 45 signs!
              </p>

              <p>
                Each dictionary includes full-color illustrations and
                black-and-white coloring pages.
              </p>

              <div className={classes.dictionaryPromoPricing}>
                <strong>$18 each</strong>
                <span>or</span>
                <strong>$28 for both!</strong>
              </div>

              <Link
                href="/store/products"
                className={classes.dictionaryPromoButton}
              >
                Explore the New Dictionaries →
              </Link>
            </div>

            <div className={classes.dictionaryPromoImage}>
              <Image
                src="/images/HCdictionaries.png"
                alt="Hands United Haitian Creole ASL English Family and Food dictionaries"
                width={1080}
                height={1350}
                sizes="(max-width: 900px) 100vw, 45vw"
                priority
              />
            </div>
          </div>
        </section>
        {/* =======================
URGENT COMMUNITY SUPPORT
======================= */}

        {/* <section className={classes.urgentSection}>
          <h2>🚨 Urgent Community Support</h2>

          <p className={classes.urgentIntro}>
            Deaf immigrants connected to our community urgently need support.
            Hands United is currently raising funds to help provide legal
            access, advocacy, and humanitarian support.
          </p>

          <div className={classes.urgentGrid}>
            <div className={classes.urgentCard}>
              <h3>🤟🏽 Help a Deaf Bahamian Woman Fight for Safety</h3>

              <p>
                A Deaf woman from the Bahamas is currently in removal
                proceedings and is seeking protection in the United States. For
                years, she navigated the immigration system alone because she
                did not have access to qualified sign language interpreters.
              </p>

              <p>
                Without accessible communication, she prepared her own
                immigration paperwork, attended important appointments without
                legal representation, and never learned that she was eligible to
                apply for a work permit. As a result, she has been unable to
                work and support herself while her case has been pending.
              </p>

              <p>
                Hands United is now providing all interpreting services for her
                case completely pro bono. We are raising funds to help cover the
                cost of legal representation so she can have a fair opportunity
                to present her case and remain safe in the United States.
              </p>

              <a
                href="https://www.zeffy.com/en-US/donation-form/help-a-deaf-bahamian-woman-fight-for-safety"
                target="_blank"
                rel="noopener noreferrer"
                className={classes.donateButton}
              >
                Support Her Case
              </a>
            </div>

            <div className={classes.urgentCard}>
              <h3>💙 A Future Worth Fighting For</h3>

              <p>
                A 16-year-old Deaf young man is facing an uncertain future.
                After experiencing years of language deprivation, he is finally
                thriving in an environment where he has access to language,
                education, and a community that believes in his potential.
              </p>

              <p>
                His family must leave the United States, but we are pursuing
                every avenue to allow him to remain and continue his education.
                He hopes to attend a residential school for Deaf students, where
                he can continue building the skills and confidence needed to
                pursue his dream of becoming a nurse or ultrasound technician.
              </p>

              <p>
                Funds will help cover insurance, living expenses,
                transportation, school needs, and future legal costs as we work
                to secure a safe and stable future for this remarkable young
                man.
              </p>

              <a
                href="https://gofund.me/755ccb007"
                target="_blank"
                rel="noopener noreferrer"
                className={classes.donateButton}
              >
                Support His Future
              </a>
            </div>

            <div className={classes.urgentCard}>
              {" "}
              <h3>🤟🏽 Help a Deaf Mexican Man Access Justice</h3>{" "}
              <p>
                {" "}
                A Deaf man from Mexico has been detained by ICE for over a month
                without access to a qualified sign language interpreter or a
                videophone. Without effective communication, he has been unable
                to fully understand the legal process or communicate with his
                family.{" "}
              </p>{" "}
              <p>
                {" "}
                Every day he remains in detention without meaningful
                communication places him at a greater disadvantage. Access to
                legal representation is critical to ensuring he can participate
                in his own immigration case and protect his rights.{" "}
              </p>{" "}
              <p>
                {" "}
                Hands United is advocating for communication access while
                raising funds to cover the cost of his legal representation.
                Your support will help ensure he has a fair opportunity to be
                heard.{" "}
              </p>{" "}
              <a
                href="https://www.zeffy.com/en-US/donation-form/help-a-deaf-man-access-justice"
                target="_blank"
                rel="noopener noreferrer"
                className={classes.donateButton}
              >
                {" "}
                Support His Case{" "}
              </a>{" "}
            </div>

            {/* Case 2 */}
        {/* <div className={classes.urgentCard}>
              <h3>⚖️ Deaf Man Unlawfully Deported</h3>

              <p>
                A Deaf man was deported without an interpreter present and
                without documentation explaining the deportation. He is
                currently stranded in a country that is not his country of
                origin and does not know why he was removed.
              </p>

              <p>
                We are raising funds to support legal investigation, advocacy,
                and assistance as we work to understand what happened and
                explore possible legal remedies.
              </p>

              <a
                href="https://www.zeffy.com/en-US/donation-form/support-a-deaf-immigrant-in-emergency-crisis-after-deportation"
                target="_blank"
                rel="noopener noreferrer"
                className={classes.donateButton}
              >
                Support His Case
              </a>
            </div> */}

        {/* <div className={classes.urgentCard}>
              <h3>👨‍👩‍👧 Russian Family Rebuilding After Detention</h3>

              <p>
                A Russian immigrant family was recently released after 4 months
                of detention at the ICE family detention center in Dilley,
                Texas. They have applied for asylum and are now working to
                rebuild their lives.
              </p>

              <p>
                At this time, they are still waiting for work authorization and
                are not legally able to work. Without a Social Security Number,
                they also have limited access to financial assistance programs.
              </p>

              <p>
                The family is currently facing urgent needs including rent,
                food, and basic necessities. We are asking our community to come
                together and support them during this critical transition
                period.
              </p>

              <a
                href="https://gofund.me/22a53a24a"
                target="_blank"
                rel="noopener noreferrer"
                className={classes.donateButton}
              >
                Support This Family
              </a>
            </div> */}
        {/* </div>
        </section>  */}
        <section className={classes.section} id="now-enrolling">
          <h2>Now Enrolling</h2>

          <div className={classes.featureGrid}>
            {/* <Link
              href="https://www.manosunidasor.org/aprender-asl/clases/registrarse"
              className={classes.featureCard}
            >
              <div className={classes.enrollmentImage}>
                <Image src={SpanishASL} alt="ASL Classes in Spanish" />
              </div>

              <h3>ASL Classes in Spanish</h3>

              <p>8-week online classes beginning November 16.</p>
            </Link> */}

            {/* <Link href="/store#professionals" className={classes.featureCard}>
              <div className={classes.enrollmentImage}>
                <Image src={Hotline} alt="ASL Classes in Spanish" />
              </div>

              <h3>Hotline Workshop</h3>

              <p>
                Join Hands United for a three-part training focused on
                accessible communication and navigation when supporting Deaf
                immigrant communities.{" "}
              </p>
            </Link> */}

            {/* <Link
              href="/programs/driver-education/register"
              className={classes.featureCard}
            >
              <div className={classes.enrollmentImage}>
                <Image src={PermitASL} alt="ASL Permit Classes" />
              </div>

              <h3>ASL Permit Classes</h3>

              <p>8-week online permit classes taught directly in ASL.</p>
            </Link> */}
            <Link
              href="/store#around-the-world-latin-america"
              className={classes.featureCard}
            >
              <div className={classes.enrollmentImage}>
                <Image
                  src={AroundTheWorldLA}
                  alt="Around the World: Latin American Sign Languages live class"
                />
              </div>

              <h3>Around the World: Latin America</h3>

              <p>
                Explore the sign languages of Latin America in this live,
                Deaf-led class for professionals, beginning January 9 with
                Mexican Sign Language (LSM), followed by Colombian Sign Language
                (LSC).
              </p>

              <p>
                <strong>Live • Online • Professional Development</strong>
              </p>
            </Link>

            <Link href="/store/async/ceu" className={classes.featureCard}>
              <div className={classes.enrollmentImage}>
                <Image
                  src={AroundTheWorld}
                  alt="Around the World Sign Languages asynchronous course"
                />
              </div>

              <h3>Around the World: Sign Languages</h3>

              <p>
                Learn 7 different sign languages through 14 hours of recorded,
                Deaf-led instruction.
              </p>

              <p>
                <strong>1.4 CEUs • Asynchronous • Taught in ASL • $100</strong>
              </p>
            </Link>

            <Link href="/store#colombian-sign-language" className={classes.featureCard}>
              <div className={classes.enrollmentImage}>
                <Image src={LSCLevel1} alt="Colombian Sign Language" />
              </div>

              <h3>Colombian Sign Language</h3>

              <p>
                Join Hands United for a 10-week class in Colombian Sign Language
                (LSC). You'll focus on clear communication and cultural
                understanding when working with Deaf Colombian immigrants and
                their families.{" "}
              </p>
            </Link>

            <Link href="/store#mexican-sign-language" className={classes.featureCard}>
              <div className={classes.enrollmentImage}>
                <Image src={LSMLevel1} alt="ASL Classes in Spanish" />
              </div>

              <h3>Mexican Sign Language</h3>

              <p>
                 Join Hands United for a 10-week class in Mexican Sign Language
                (LSM). You'll focus on clear communication and cultural
                understanding when working with Deaf Mexican immigrants and
                their families.{" "}
              </p>
            </Link>
          </div>
        </section>
        <section className={classes.section}>
          {/* =======================
    DOWNLOAD OUR APP
======================= */}
          {/* <section className={classes.section} id="app">
            <h2>Download Our App</h2>

            <div className={classes.featureGrid}> */}
          {/* iPhone */}
          {/* <a
                href="https://apps.apple.com/us/app/hands-united-oregon/id6747975975"
                target="_blank"
                rel="noopener noreferrer"
                className={classes.featureCard}
              >
                <div className={classes.imageWrapper}>
                  <Image
                    src={iphone}
                    alt="Download Hands United app for iPhone"
                    width={120}
                    height={120}
                  />
                </div>
                <h3>Download for iPhone</h3>
                <p>Available on the Apple App Store.</p>
              </a> */}

          {/* Android */}
          {/* <a
                href="https://play.google.com/store/apps/details?id=com.createcommunity.handsunitedoregon&pcampaignid=web_share"
                target="_blank"
                rel="noopener noreferrer"
                className={classes.featureCard}
              >
                <div className={classes.imageWrapper}>
                  <Image
                    src={android}
                    alt="Download Hands United app for Android"
                    width={120}
                    height={120}
                  />
                </div>
                <h3>Download for Android</h3>
                <p>Available on Google Play.</p>
              </a>
            </div>
          </section> */}
          {/* =======================
   NEW: LEARN & SAVE MORE
======================= */}
          <section className={classes.section} id="pd">
            <h2>Learn Anytime & Stay Connected</h2>

            <div className={classes.featureGrid}>
              {/* Async CEU Courses */}
              <Link
                href="https://www.handsunitedor.org/store#async"
                className={classes.featureCard}
              >
                <div className={classes.featureIcon}>
                  <Clock aria-hidden="true" />
                </div>
                <h3>Async CEU Courses</h3>
                <p>
                  Earn CEUs on your own schedule. Access recorded workshops
                  anytime and learn at your own pace.
                </p>
                <p>
                  <strong>
                    ✔ Flexible • ✔ Self-Paced • ✔ Professional Development
                  </strong>
                </p>
              </Link>

              {/* Membership */}
              <Link
                href="https://www.handsunitedor.org/membership"
                className={classes.featureCard}
              >
                <div className={classes.featureIcon}>
                  <Handshake aria-hidden="true" />
                </div>
                <h3>Join Our Membership</h3>
                <p>
                  Hands United provides specialized language access, legal and
                  educational support, resource development, and virtual event
                  services for schools, agencies, interpreters, attorneys, and
                  organizations serving Deaf and multilingual communities.
                </p>
                <p>
                  <strong>Get 10% off workshops</strong>
                </p>
              </Link>
            </div>
          </section>
          <section className={classes.section} id="services">
            <h2>Professional & Accessibility Services</h2>

            <p>
              Hands United provides specialized language access, educational
              support, and virtual event services for schools, agencies,
              interpreters, and organizations serving Deaf and multilingual
              communities.
            </p>

            <div className={classes.featureGrid}>
              {/* Legal Professional Resources & Case Support */}
              <Link
                href="/programs/immigration-support/legal-professionals"
                className={classes.featureCard}
              >
                <div className={classes.featureIcon}>
                  <Scale aria-hidden="true" />
                </div>

                <h3>Legal Professional Resources &amp; Case Support</h3>

                <p>
                  Resources and specialized support for attorneys, legal service
                  providers, and advocates working with Deaf and hard of hearing
                  immigrants.
                </p>

                <p>
                  <strong>
                    Global sign language interpreters • DHH-specific evaluators
                    • Country conditions experts • Communication evaluations •
                    Consultation
                  </strong>
                </p>
              </Link>

              {/* Global Sign Language Interpreting */}
              <Link href="/store#services" className={classes.featureCard}>
                <div className={classes.featureIcon}>
                  <Globe2 aria-hidden="true" />
                </div>

                <h3>Global Sign Language Interpreting</h3>

                <p>
                  Interpreting support across global sign languages, including
                  work alongside skilled Deaf interpreters.
                </p>
              </Link>

              {/* IEP Translation Verification */}
              <Link href="/store#services" className={classes.featureCard}>
                <div className={classes.featureIcon}>
                  <FileCheck2 aria-hidden="true" />
                </div>

                <h3>IEP Translation Verification</h3>

                <p>
                  Review Spanish IEP translations for accuracy, terminology, and
                  clarity.
                </p>
              </Link>

              {/* Custom Dictionaries */}
              <Link href="/store#services" className={classes.featureCard}>
                <div className={classes.featureIcon}>
                  <BookOpen aria-hidden="true" />
                </div>

                <h3>Custom Multilingual Dictionaries</h3>

                <p>
                  Customized dictionaries connecting a spoken or written
                  language with a signed language using the vocabulary your
                  organization needs.
                </p>
              </Link>

              {/* Virtual Event Support */}
              <Link href="/store#services" className={classes.featureCard}>
                <div className={classes.featureIcon}>
                  <MonitorPlay aria-hidden="true" />
                </div>

                <h3>Virtual Event Support</h3>

                <p>
                  Professional Zoom hosting, accessible virtual school tours,
                  and other technical support for Deaf-centered events.
                </p>
              </Link>
            </div>

            <div className={classes.servicesCta}>
              <Link href="/store#services" className={classes.programButton}>
                View All Services →
              </Link>
            </div>
          </section>
          {/* =======================
    NEW FEATURED RESOURCES
======================= */}
          <section className={classes.section} id="resources">
            <h2>New & Featured Resources</h2>

            <div className={classes.featureGrid}>
              {/* Searchable Dictionary */}
              <Link
                href="/learn-asl/dictionary"
                className={classes.featureCard}
              >
                <div className={classes.featureIcon}>
                  <Search aria-hidden="true" />
                </div>
                <h3>Search All Dictionaries</h3>
                <p>
                  Explore our new multilingual ASL dictionary. Search across all
                  languages in one place.
                </p>
              </Link>

              {/* Store Dictionaries */}
              <Link href="/store#products" className={classes.featureCard}>
                <div className={classes.featureIcon}>
                  <BookOpen aria-hidden="true" />
                </div>
                <h3>Buy Our Printed Dictionaries</h3>
                <p>
                  Support our work and access full-color multilingual ASL
                  dictionaries for families and classrooms.
                </p>
              </Link>

              {/* Digital KYR Card */}
              <Link
                href="/programs/immigration-support/digital-kyr"
                className={classes.featureCard}
              >
                <div className={classes.featureIcon}>
                  <Smartphone aria-hidden="true" />
                </div>
                <h3>Digital Know Your Rights Card</h3>
                <p>
                  Interactive digital rights card. Choose your sign language and
                  watch the video in your language.
                </p>
              </Link>

              {/* Printable KYR Card */}
              <Link
                href="/programs/immigration-support/know-your-rights"
                className={classes.featureCard}
              >
                <div className={classes.featureIcon}>
                  <IdCard aria-hidden="true" />
                </div>
                <h3>Download Know Your Rights Card</h3>
                <p>
                  Printable and downloadable Know Your Rights cards for ICE
                  situations and legal protection.
                </p>
              </Link>
            </div>
          </section>

          <section className={classes.section} id="upcoming">
            <h2>Upcoming Programs</h2>
            <p>
              Hands United offers classes, workshops, and community programs
              supporting Deaf immigrants, families, and professionals working in
              multilingual environments.
            </p>

            <div className={classes.programButtons}>
              <Link
                href="/store#family-community"
                className={classes.programButton}
              >
                <UsersRound
                  aria-hidden="true"
                  className={classes.programIcon}
                />
                <span>See Family &amp; Community Workshops</span>
              </Link>

              <Link href="/store#immigration" className={classes.programButton}>
                <Scale aria-hidden="true" className={classes.programIcon} />
                <span>See Immigration Workshops</span>
              </Link>

              <Link
                href="/store#professionals"
                className={classes.programButton}
              >
                <GraduationCap
                  aria-hidden="true"
                  className={classes.programIcon}
                />
                <span>See Professional Development</span>
              </Link>

              <Link
                href="/store#driver-education"
                className={classes.programButton}
              >
                <CarFront aria-hidden="true" className={classes.programIcon} />
                <span>See Driver Education Classes</span>
              </Link>
            </div>
          </section>
          <section className={classes.newsletterSection}>
            <div className={classes.newsletterContent}>
              {/* <div className={classes.newsletterIcon} aria-hidden="true">
                📬
              </div> */}

              <div>
                <h2>Stay Connected</h2>

                <p>
                  Get notified about new classes, workshops, community programs,
                  resources, and other Hands United updates.
                </p>

                <a
                  href="https://www.zeffy.com/en-US/newsletter-form/subscribe-to-get-notified-about-new-events-20792"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={classes.newsletterButton}
                >
                  Subscribe to Our Newsletter
                </a>
              </div>
            </div>
          </section>
          {/* =======================
   NATIONAL PARTNERSHIPS
======================= */}

          <h2>Resources Galore!</h2>
          <p>We are excited to share our resources with you!</p>

          <p>
            We have a{" "}
            <Link href="https://www.manosunidasor.org/aprender-asl/diccionario">
              searchable Spanish/ASL dictionary
            </Link>{" "}
            available online in our Spanish website.
          </p>

          <p>
            We have also made communication boards for use in ICE/immigration
            situations. Please download them and share them as needed.
          </p>
          <Link href="https://drive.google.com/drive/folders/1OTmVwvIq9h2ntIJuCkol6lKGhCsHSPv9?usp=drive_link">
            <div className={classes.responsiveImageWrapper}>
              <Image
                src={ICE}
                width={800}
                height={500}
                alt="ICE communication boards"
              />
            </div>
          </Link>

          <div className={classes.responsiveImageWrapper}>
            <h2>Languages Supported</h2>
            <p>
              To date, we have provided ASL classes and resources in Tigrinya,
              Amharic, Burmese, Russian, Spanish, and Chuukese. We look forward
              to continuing to grow in our outreach. Vote on our next languages{" "}
              <Link href={"https://celenaponce.aidaform.com/language-s-needed"}>
                here
              </Link>
            </p>
          </div>
        </section>

        <section className={classes.section}>
          <h2>Who We Are</h2>
          <p>
            Beginning in 2021 through the Center for Deaf and Hard of Hearing
            Youth (CDHY) in Washington State, we offered American Sign Language
            in spoken Spanish to 6 families. Since that time, we have grown to
            over 330 families across the US. In May 2024, we decided to start
            our non-profit organization to offer more services to our families.
          </p>
          <p>
            Our board members have over 50 years of experience working with Deaf
            children and immigrant families. We also partner with organizations
            in 10 states. <Link href="/about/our-team">Click here</Link> for
            more information about our board.
          </p>
        </section>

        <section className={classes.section}>
          <h2>Our Mission</h2>
          <p>
            Hands United’s mission is to reduce language deprivation among Deaf
            and hard-of-hearing children in immigrant families by addressing the
            language and cultural barriers that often prevent effective
            communication and access to essential services.
          </p>
          <p>
            We empower families by providing comprehensive support that includes
            multilingual American Sign Language classes, English/ASL instruction
            for newly arrived Deaf individuals, enrichment workshops, school and
            IEP advocacy, immigration and legal resource connections, community
            support programs, and employment readiness services.
          </p>
          <p>
            In addition, we strengthen the professional ecosystem that serves
            Deaf communities by offering interpreter and translation services,
            professional development workshops, and media/resource development.
            As part of our commitment to equitable access, we also support and
            provide pathways for the certification of foreign sign language
            interpreters—particularly for those coming from countries where no
            formal certification system exists—ensuring they can continue to
            serve their communities with recognized qualifications.
          </p>
          <p>
            Through these combined efforts, we strive to foster lifelong
            inclusivity, expand sign language proficiency across diverse
            populations, and promote greater independence, access, and
            self-determination for Deaf and hard-of-hearing individuals and
            their families.
          </p>
          <h2>Teachers Pay Teachers</h2>
          <p>
            Some of our earlier multilingual resources remain available on
            Teachers Pay Teachers. Our newest and most up-to-date materials are
            now available through the Hands United Store.
          </p>
          <Link href="https://www.teacherspayteachers.com/store/manos-unidas">
            <div className={classes.responsiveImageWrapper}>
              <Image
                src={TPT}
                width={900}
                height={500}
                alt="Teachers Pay Teachers store"
              />
            </div>
          </Link>
          {/* <AidaFormEmbed /> */}
        </section>
      </main>
    </>
  );
}
