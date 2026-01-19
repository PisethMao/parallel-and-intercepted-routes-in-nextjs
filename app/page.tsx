import Gallery from "@/components/gallery/Gallery";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.stack}>
        <main className={styles.content}>
          <h1 className={styles.title}>Welcome to the Home Page</h1>
          <p
            className={`${styles.text} ${styles.textInteractive}`}
            tabIndex={0}
          >
            This is the main content of the home page.
          </p>
          <p
            className={`${styles.text} ${styles.textInteractive}`}
            tabIndex={0}
          >
            សួស្ដី! សូមស្វាគមន៍មកកាន់ទំព័រដើម!
          </p>
          <p
            className={`${styles.text} ${styles.textInteractive}`}
            tabIndex={0}
          >
            នេះគឺជាគេហៈទំព័ររបស់ខ្ញុំ សម្រាប់សាកល្បងពុម្ពអក្សរ (font)
            និងការរៀបចំអក្សរ។
          </p>
          <p
            className={`${styles.text} ${styles.textInteractive}`}
            tabIndex={0}
          >
            ខ្ញុំកំពុងរៀន Next.js និង Tailwind CSS ដើម្បីបង្កើត UI ស្អាត។
          </p>
          <p
            className={`${styles.text} ${styles.textInteractive}`}
            tabIndex={0}
          >
            នៅថ្ងៃនេះ ខ្ញុំកំពុងសាកល្បងការបង្ហាញអក្សរខ្មែរ នៅលើគេហៈទំព័រ
            ដើម្បីមើលឃើញថា ពុម្ភអក្សរ និង spacing ស្អាត និងងាយអាន ឬក៏អត់។
          </p>
          <button className={styles.button} type="button">
            Hover Me <span aria-hidden>✨</span>
          </button>
        </main>
        <Gallery />
      </div>
    </div>
  );
}
