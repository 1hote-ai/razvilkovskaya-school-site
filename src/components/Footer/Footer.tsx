import styles from './Footer.module.scss';

export function Footer() {
  return (
    <footer className={styles.footer} aria-label="Подвал сайта">
      <div className={styles.footer__inner}>
        <div className={styles.footer__grid}>
          <div className={styles.footer__col}>
            <h3 className={styles.footer__title}>МБОУ «Развилковская СОШ с УИОП»</h3>
            <p className={styles.footer__desc}>
              Учебный корпус МБОУ «Развилковская СОШ с УИОП» в посёлке совхоза имени Ленина (бывш. СОШ совхоза им. Ленина, присоединена в 2025 г.).
            </p>
            <span className={styles.footer__cadastral}>
              Здание введено в эксплуатацию в 1989 г. · Площадь ~6 000 м²
            </span>
          </div>

          <div className={styles.footer__col}>
            <h4 className={styles.footer__subtitle}>Адрес и расположение</h4>
            <p className={styles.footer__infoText}>
              Московская область, Ленинский городской округ, пос. совхоза имени Ленина, д. 17А
            </p>
            <span className={styles.footer__cadastral}>
              Кадастровый номер: 50:21:0000000:31860
            </span>
          </div>

          <div className={styles.footer__col}>
            <h4 className={styles.footer__subtitle}>Режим работы</h4>
            <p className={styles.footer__infoText}>
              Понедельник — Пятница: с 08:00 до 19:00
            </p>
            <p className={styles.footer__infoText}>
              Учебные занятия (1–11 классы), внеурочная деятельность и спортивные секции
            </p>
          </div>
        </div>

        <div className={styles.footer__bottom}>
          <p>© {new Date().getFullYear()} МБОУ «Развилковская СОШ с УИОП»</p>
          <div className={styles.footer__links}>
            <a href="#about" className={styles.footer__link}>О школе</a>
            <a href="#space" className={styles.footer__link}>Пространство</a>
            <a href="#day" className={styles.footer__link}>Расписание</a>
            <a href="#achievements" className={styles.footer__link}>Достижения</a>
            <a href="#events" className={styles.footer__link}>События</a>
            <a href="#gallery" className={styles.footer__link}>Галерея</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
