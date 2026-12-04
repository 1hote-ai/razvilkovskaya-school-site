import styles from './About.module.scss';
const aboutImage = '/images/IMG_0131.jpg';

export function About() {
  return (
    <section id="about" className={styles.about} aria-label="О школе">
      <div className={styles.about__inner}>
        <div className={styles.about__visual}>
          <img 
            src={aboutImage} 
            alt="Стенд школы и карта России" 
            className={styles.about__image}
            loading="lazy"
          />
        </div>

        <div className={styles.about__content}>
          <span className={styles.about__kicker}>История и традиции</span>
          <h2 className={styles.about__title}>О нашей школе</h2>
          <p className={styles.about__text}>
            Учебный корпус в посёлке совхоза имени Ленина (д. 17А), вошедший в состав МБОУ «Развилковская СОШ с УИОП», открыл свои двери 1 сентября 1989 года. На протяжении более 35 лет здесь бережно сохраняются педагогические традиции, преемственность поколений учителей и дух стремления к знаниям.
          </p>
          <p className={styles.about__desc}>
            Здание общей площадью около 6 000 м² оборудовано всем необходимым для комфортной учёбы и всестороннего развития: просторный спортивный зал, уличная площадка во дворе, светлый актовый зал, профильные кабинеты и современные лаборатории.
          </p>
          
          <div className={styles.about__stats}>
            <div className={styles.stat}>
              <span className={styles.stat__value}>1989</span>
              <span className={styles.stat__label}>Год открытия</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.stat__value}>~6&nbsp;000</span>
              <span className={styles.stat__label}>Площадь здания, м²</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.stat__value}>~1&nbsp;250</span>
              <span className={styles.stat__label}>Учеников (ориентир)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
