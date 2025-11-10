import Styles from "./home.module.css";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { properties } from "../../utils/propertiesData";
import { specialties } from "../../utils/propSpecialtiesData";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { HiMiniUsers } from "react-icons/hi2";
import { LuBedDouble } from "react-icons/lu";
import { LuBath } from "react-icons/lu";
import { BsArrowRight } from "react-icons/bs";
import aboutImg from "/assets/about-img.png"

const Home = () => {
  var settings = {
    dots: false,
    infinite: false,
    speed: 300,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    arrow: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: false,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          // initialSlide: 2,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <main>
      {/* hero section */}
      <div className={Styles.hero}>
        <Header />
        <div className={Styles.heroContents}>
          <div className={Styles.heroTitle}>
            <h1>BE OUR GUEST</h1>
            <div>
              <p>LIVE LIKE A KING IN OUR BEST HOUSE</p>
            </div>
          </div>

          <div className={Styles.searchContainer}>
            <form className={Styles.heroSearch}>
              {/* location */}
              <div>
                <select>
                  <option value="">Location</option>
                  <option value="lagos">Lagos</option>
                  <option value="abuja">Abuja</option>
                  <option value="porthacort">Potarcourt</option>
                  <option value="enugu">Enugu</option>
                </select>
              </div>
              {/* location */}

              {/* date */}
              <div>
                <select className={Styles.date}>
                  <option value="">Date</option>
                  <option value="">
                    <input type="date" />
                  </option>
                </select>
              </div>
              {/* date */}

              {/* guest */}
              <div>
                <select className={Styles.guest}>
                  <option value="">Guest</option>
                  <option value="">
                    <input type="range" />
                  </option>
                </select>
              </div>
              {/* guest */}

              {/* price */}
              <div>
                <select className={Styles.price}>
                  <option value="">Price</option>
                  <option value="">
                    <input type="range" />
                  </option>
                </select>
              </div>

              <button>Search</button>
            </form>
          </div>
        </div>
      </div>
      {/* hero section */}

      {/* top pick villas */}
      <section className="container">
        <div className={Styles.topVillasContents}>
          <div className={Styles.topVillasTitle}>
            <h2>Top Pick Villas</h2>
            <p>
              Curabitur efficitur ante vel mi bibendum, et maximus nisl
              ultricies. Morbi nec tempus dui, sit amet facilisis nisl. Ut vel
              urna quis urna tristique tempus. Etiam lobortis est at mauris
              eleifend, id tempor purus ultricies.
            </p>
          </div>

          <div>
            <Slider {...settings}>
              {properties.map((property) => {
                const { id, gallery, title, priceTag, location, capacity } =
                  property;
                return (
                  <div key={id} className={Styles.propertiesCard}>
                    <div className={Styles.imageContainer}>
                      <img src={gallery} alt="" />
                      <div className={Styles.priceTag}>
                        <p>{priceTag}</p>
                      </div>
                    </div>
                    {/*  */}
                    <div className={Styles.propertyContents}>
                      <div className={Styles.propertyLocation}>
                        <p>{location.country}</p>
                        <div className={Styles.dot}></div>
                        <p>{location.area}</p>
                      </div>
                      <h3>{title}</h3>
                      <div className={Styles.propertyCapacity}>
                        <div className={Styles.capacity}>
                          <HiMiniUsers /> {capacity.guests} guests
                        </div>
                        <div className={Styles.capacity}>
                          <LuBedDouble /> {capacity.bedrooms} bedrooms
                        </div>
                        <div className={Styles.capacity}>
                          <LuBath /> {capacity.bathrooms} bathrooms
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </Slider>
          </div>
        </div>
      </section>

      {/* our region */}
      <section className={Styles.ourRegionContainer}>
        <div className="container">
          <div className={Styles.ourRegionContents}>
            <div className={Styles.ourRegionTitle}>
              <h2>OUR REGIONS</h2>
              <p>
                Fusce blandit magna eget felis dapibus, ac lacinia quam
                faucibus. Quisque feugiat felis a quam volutpat, non scelerisque
                nibh scelerisque.
              </p>
            </div>

            {/*  */}
            <div className={Styles.regions}>
              <div className={Styles.mountains}>
                <div className={Styles.mountainsContents}>
                  <h3>Mountains</h3>
                  <p>
                    <strong>87</strong> properties
                  </p>
                </div>
              </div>
              <div className={Styles.coastline}>
                <div className={Styles.coastalinesContents}>
                  <h3>Coastlines</h3>
                  <p>
                    <strong>63</strong> properties
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* propeties specialties section */}
      <section className="container">
        <div className={Styles.subPropSpecalties}>
          <h2 className={Styles.propSpecaltiesTitle}>
            Our properties specialities
          </h2>
          <div className={Styles.specialties}>
            {specialties.map((specialty) => {
              const { id, title, desc, image } = specialty;
              return (
                <div id={id} className={Styles.specialty}>
                  {/* <Icon/> */}
                  <img src={image} alt="" className={Styles.specialtiesImg} />
                  <div className={Styles.specialtyDesc}>
                    <h3>{title}</h3>
                    <div>
                      <p>{desc}</p>
                      <BsArrowRight />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA  section*/}
      <section className={Styles.ctaContainer}>
        <div className={Styles.ctaCard}>
          <div className={Styles.ctaCardTitle}>
            <p>BECOME A HOST</p>
            <h3>Become a host</h3>
          </div>
          <p>
            Join the elite league of hosts specializing in luxury villas and
            unlock a world of exclusive opportunities.
          </p>
          <button className={Styles.ctaBtn}>JOIN TODAY</button>
        </div>
      </section>

      {/* about */}
      <section className="container">
        <div className={Styles.aboutSectionContents}>
          <div className={Styles.aboutLeft}>
            <div className={Styles.aboutLeftTop}>
              <h2>About us</h2>
              <p className={Styles.aboutPara}>
                Curabitur efficitur ante vel mi bibendum, et maximus nisl
                ultricies. Morbi nec tempus dui, sit amet facilisis nisl.
              </p>
              <p className={Styles.aboutPara}>
                Ut vel urna quis urna tristique tempus. Etiam lobortis est at
                mauris eleifend, id tempor purus ultricies.
              </p>
              <p className={Styles.aboutPara}>
                Curabitur efficitur luctus enim nec sollicitudin. Fusce
                venenatis venenatis lorem eu accumsan. Nunc sit amet mi vitae
                odio porttitor feugiat. Sed quis sem elementum, viverra ligula
                at, lobortis magna. Praesent congue nibh in dolor rutrum, et
                euismod quam elementum.
              </p>
              <p className={Styles.aboutPara}>
                Mauris justo felis, iaculis quis sagittis sit amet, feugiat
                vitae est. Aliquam porta ex elit, sit amet rutrum turpis egestas
                viverra. Quisque at libero purus.
              </p>
            </div>
            <p className={Styles.aboutLeftbottom}>We strive to offer you best possible homes to stay.</p>
          </div>
          <img src={aboutImg} alt="" />
        </div>
      </section>

      {/*  */}
      <Footer/>
    </main>
  );
};

export default Home;
