import styles from './Details.module.css'

export default function Details() {
  return (
    <section id="details" className={`${styles.detailsSection} section`}>
      <div className="container">
        <div className="section-header reveal fade-up">
          <h2 className="section-title">When &amp; Where</h2>
          <div className="divider" />
        </div>

        <div className={styles.detailsGrid}>
          <div className={`${styles.detailCard} reveal fade-up`}>
            <h3 className="serif">Wedding Party</h3>
            <p className={styles.date}>December 9, 2026</p>
            <p className={styles.time}>Wedding at 8:00 PM</p>
            <p className={styles.location}>Boulevard Hall, Ras El-Bar City</p>
            <p className={styles.address}>Damietta – Egypt</p>
            <a
              className={styles.mapBtn}
              href="https://www.google.com/maps/place/Boulevard+Hall,+Ras+El-Bar+City,+Damietta+Desert,+Damietta+Governorate+8072140/data=!4m2!3m1!1s0x14f9f1004171a4cb:0x862faef0926f8886!18m1!1e1?utm_source=mstt_1&entry=gps&coh=192189&g_ep=CAESBzI2LjQ4LjAYACDXggMqhwEsOTQyMDczOTQsOTQyMDc1MDYsOTQyMDg1MDYsOTQyMTg2NTMsOTQyMjk4MzksMTAwODQ4MTAyLDEwMDgzODU1NCwxMDA4MjUwMjUsMTAwODI3OTc1LDEwMDgzODM1OSwxMjE4MTY0NjEsMTAwODUwMzYyLDEwMDg0NTkzNCwxMDA4NDc0NDVCAkVH&skid=05e3cb3b-c632-4303-aebc-1ba5691ea119&g_st=ac"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Directions ↗
            </a>
          </div>
        </div>

        <div className={`${styles.mapContainer} reveal fade-up`}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.0525083630428!2d31.826838300000002!3d31.495240499999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14f9f1004171a4cb%3A0x862faef0926f8886!2sBoulevard%20Hall!5e0!3m2!1sen!2seg!4v1796604342298!5m2!1sen!2seg"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Venue Map"
          />
        </div>
      </div>
    </section>
  )
}
