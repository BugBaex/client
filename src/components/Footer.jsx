import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaPhoneAlt } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <>
      <section className="subscription">
        <div className="subscription-c1">
          <span>{t("footer.subscriptionTitle")}</span>
          <span>{t("footer.subscriptionSubtitle")}</span>
        </div>
        <div className="subscription-c2">
          <div>
            <input type="email" placeholder={t("footer.email")} />
            <button type="submit">{t("footer.subscribeBtn")}</button>
          </div>
        </div>
      </section>
      <section className="footer">
        <div className="footer-main">
          <div className="footer-container">
            <div className="sec aboutus">
              <h2>{t("footer.aboutTitle")}</h2>
              <p>{t("footer.aboutText")}</p>
              <ul className="footer-social">
                <li><Link to="/"><FaFacebook /></Link></li>
                <li><Link to="/"><FaTwitter /></Link></li>
                <li><Link to="/"><FaInstagram /></Link></li>
                <li><Link to="/"><FaYoutube /></Link></li>
              </ul>
            </div>
            <div className="sec quicklinks">
              <h2>{t("footer.supportTitle")}</h2>
              <ul>
                <li><Link to="/">{t("footer.faq")}</Link></li>
                <li><Link to="/">{t("footer.privacy")}</Link></li>
                <li><Link to="/">{t("footer.help")}</Link></li>
                <li><Link to="/">{t("footer.contact")}</Link></li>
              </ul>
            </div>
            <div className="sec quicklinks">
              <h2>{t("footer.materialsTitle")}</h2>
              <ul>
                <li><Link to="/">{t("footer.metals")}</Link></li>
                <li><Link to="/">{t("footer.minerals")}</Link></li>
                <li><Link to="/">{t("footer.polymers")}</Link></li>
                <li><Link to="/">{t("footer.organic")}</Link></li>
              </ul>
            </div>
            <div className="sec contact">
              <h2>{t("footer.contactUsTitle")}</h2>
              <ul className="footer-info">
                <li>
                  <span><FaPhoneAlt /></span>
                  <p><Link to="tel:+12345678900">{t("footer.phone")}: +1 234 567 8900</Link></p>
                </li>
                <li>
                  <span><IoIosMail /></span>
                  <p><Link to="mailto:connect@greenloop.io">{t("footer.email")}: connect@greenloop.io</Link></p>
                </li>
              </ul>
            </div>
          </div>
          <div className="copyrightText">
            <p>Copyright ©{new Date().getFullYear()} GreenLoop</p>
            <p>{t("footer.madeBy")} <strong>Navijanai</strong></p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Footer;