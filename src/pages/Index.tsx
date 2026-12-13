import { Footer } from '@/components/Footer';
import Navbar from '@/components/Navbar';
import {
  Mail,
  Clock,
  Phone,
  MapPin,
  Printer,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Keyboard } from "swiper/modules";
import { motion } from "framer-motion";
import { Button } from '@/components/ui/button';
import { Link, useNavigate } from 'react-router-dom';
import { directionsUrl, location, mapUrl, open_mon_fri, open_sat, open_sun, pharmEmail, pharmFax, pharmPhone, pharmWhatsApp, province } from '@/constant/helper';
import ServiceCard from '@/components/ServiceCard';
import { useTranslation } from "react-i18next";
import { useEffect, useState } from 'react';
import TransferForm from "@/components/TransferForm";
import { useFormFeedback } from "@/components/useFormFeedback";

type WhyChooseItem = {
  title: string;
  desc: string;
};

export type { StatusType } from "@/components/useFormFeedback";

export type ServicesTypes = {
  title: string;
  desc: string;
  short_desc: string;
  link?: string;
}

const Index = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const feedback = useFormFeedback();
  const { loading, setLoading, status, setStatus } = feedback;
  const [email, setEmail] = useState<string>("")
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    let frame = 0;
    const startAfterPaint = () => {
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => setVideoReady(true));
      });
    };
    if (document.readyState === "complete") startAfterPaint();
    else window.addEventListener("load", startAfterPaint, { once: true });
    return () => {
      window.removeEventListener("load", startAfterPaint);
      cancelAnimationFrame(frame);
    };
  }, []);

  const handleSubmitSubscribe = async () => {
    setLoading(true)
    try {
        if(email === "") {
          setStatus({type: "error", message: t("messages.newsletter.err1")})
          setLoading(false)
          
          return;
        }
        const { db, addDoc, collection, getDocs, query, serverTimestamp, where } = await import("@/firebase");
        const newsletterCollection = collection(db, 'newsletter');
        const q = query(newsletterCollection, where('email', '==', email.toLowerCase()));

        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
            setLoading(false)
            return setStatus({type: "success", message: t("messages.newsletter.success2")})
        }
        await addDoc(newsletterCollection, {
          email: email.toLowerCase(),
          createdAt: serverTimestamp()
        });

        setLoading(false);
        setEmail('');
        // setStatus({type: "success", message: t("messages.newsletter.success")})
        navigate('/thank-you')
    } catch (error) {
        console.log(error, 'error')
        setStatus({type: "error", message: t("messages.newsletter.err2")})
        setLoading(false)
    }
  };

  const whyChoose = t(
    "HomePage.chooseOlympic.why_choose",
    { returnObjects: true }
  ) as WhyChooseItem[];

  const services = t(
    "HomePage.services.services",
    { returnObjects: true }
  ) as ServicesTypes[];
  const featuredServices = services
    .map((service, index) => ({ service, index }))
    .filter(({ service, index }) => index < 6 || service.link);

  return (
    <>
      
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <main>
          {/* Hero Section */}
          <section className="relative h-screen overflow-hidden">
            <Navbar />
            {/* Background Video */}
            <video
              className="absolute inset-0 h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              poster="/pharmacy-hero.webp"
              preload="none"
              src={videoReady ? "/pharmacy-hero.mp4" : undefined}
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/10" />

            {/* Text Content */}
            <div className="lg:px-12 px-5 md:px-8 relative z-10 flex h-full items-center justify-center text-center">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                viewport={{ once: true, amount: 0.08 }} 
                className="flex flex-col items-start w-full h-full"
              >
                <span className="text-white font-semibold w-auto mb-4 mt-14 inline-block rounded-full bg-white/20 px-4 py-1 text-sm backdrop-blur-md">
                  {t("HomePage.hero.badge")}
                </span>

                <h1 data-hero-heading className="block text-white text-4xl mt-6 font-bold leading-tight sm:text-5xl md:text-6xl text-left">
                  {t("HomePage.hero.title")} Olympic Park <br className="hidden md:block" /> Community Pharmacy
                </h1>

                <p className="mt-6 text-lg leading-tight text-white md:text-xl text-left md:max-w-2xl font-normal">
                  {t("HomePage.hero.subText")}
                </p>

                <div className="mt-10 flex flex-wrap justify-center gap-4">
                  <Button 
                    onClick={() => {
                      document
                        .getElementById("prescription")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="cursor-pointer py-6 rounded-xl bg-main px-6 font-medium text-white shadow-lg transition hover:bg-main-light"
                  >
                    {t("HomePage.hero.btnText1")}
                  </Button>

                  <Button asChild
                    className="cursor-pointer py-6 rounded-xl border border-white/40 bg-white/10 px-6 font-medium text-white backdrop-blur-md transition hover:bg-white/20">
                    <Link to="/contact">{t("HomePage.hero.btnText2")}</Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </section>

          <section className="bg-access-grey lg:px-12 px-5 md:px-8 py-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              viewport={{ once: true, amount: 0.08 }}
              className="mx-auto max-w-7xl"
            >
              <div className="mx-auto mb-10 max-w-3xl text-center">
                <h2 data-section-heading className="inline mt-5 text-2xl tracking-tight text-main md:text-4xl">
                  {t("HomePage.chooseOlympic.title")} Olympic Park Community Pharmacy
                </h2>
              </div>
              <div className="grid items-start gap-6 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="relative">
                  <img
                    src="/pharmacist-at-pharmacy-counter.webp"
                    width={1200}
                    height={1200}
                    loading="lazy"
                    decoding="async"
                    alt="Pharmacist helping a customer at a pharmacy counter"
                    className="w-full h-90 object-cover rounded-3xl shadow-2xl"
                  />

                  <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur rounded-2xl p-2 shadow-lg">
                    <p className="text-blue-900 font-bold text-lg">
                      {t("HomePage.chooseOlympic.text1")}
                    </p>
                    <p className="text-slate-600 mt-1 text-sm">
                      {t("HomePage.chooseOlympic.text2")}
                    </p>
                  </div>
                </div>

                <ul className="list-disc pl-6 space-y-3">
                  {whyChoose.map((item, index) => (
                    <li key={index} className="text-gray-600 text-left">
                      <span className="text-black font-bold">
                        {item.title}
                      </span>
                      : {item.desc}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </section>

          {/* Prescription Section */}
          <TransferForm {...feedback} />

          {/* Services Preview */}
          <section className="bg-white lg:px-12 px-5 md:px-8 md:pt-16 md:pb-16 pt-16 pb-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center">
                <h2 data-section-heading className="inline mt-5 text-2xl tracking-tight text-main md:text-4xl">
                  {t("HomePage.services.title")}
                </h2>
                <p className="mt-4 text-lg font-light leading-relaxed text-gray-600">
                  {t("HomePage.services.subTitle")}
                </p>
              </div>
              <div className='md:hidden'>
                <Swiper
                  spaceBetween={24}
                  slidesPerView={1}
                  keyboard={{ enabled: true }}
                  navigation
                  modules={[Navigation, Keyboard]}
                  className="w-full pb-12 [&_.swiper-slide]:h-auto [&_.swiper-slide]:flex mt-10"
                  breakpoints={{
                    640: {
                      slidesPerView: 2,
                      spaceBetween: 24,
                    },
                    1024: {
                      slidesPerView: 3,
                      spaceBetween: 28,
                    },
                  }}
                >
                  {featuredServices.map(({ service, index }) => (
                    <SwiperSlide key={service.title} className="h-auto mb-12">
                      <ServiceCard index={index} {...service} />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
              <div className="hidden md:grid xl:grid-cols-3 md:grid-cols-2 gap-8 mt-10">
                {featuredServices.map(({ service, index }) => (
                  <ServiceCard
                    key={service.title}
                    index={index}
                    {...service}
                  />
                ))}
              </div>
            </div>

            <Button asChild
              className="bg-main px-6 py-6 md:mt-8 font-semibold text-white shadow-lg cursor-pointer transition hover:bg-main-light"
            >
              <Link to="/services">{t("HomePage.services.btnText")}</Link>
            </Button>
          </section>

          {/* Newsletter */}
          <section className="lg:px-12 px-5 md:px-8 py-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              viewport={{ once: true, amount: 0.08 }}
              className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl bg-linear-to-br from-slate-900 via-slate-800 to-emerald-950 p-8 text-center text-white shadow-2xl md:p-12"
            >
              {/* Glow Effects */}
              <div className="absolute -left-20 top-0 h-60 w-60 rounded-full bg-emerald-500/20 blur-3xl" />
              <div className="absolute -right-20 bottom-0 h-60 w-60 rounded-full bg-cyan-500/20 blur-3xl" />

              {/* Content */}
              <div className="relative z-10">
                <Mail className="mx-auto mb-4 text-emerald-400" size={36} />

                <h2 className="text-3xl font-bold">
                  {t("HomePage.subscribe.title")}
                </h2>

                <p className="mt-3 text-slate-300 ">
                  {t("HomePage.subscribe.subTitle")}
                </p>
                {status && <p className={`${status.type === 'success' ? 'text-green-300' : 'text-red-300'} text-semibold`}>{status.message}</p>}
                <div className="mx-auto mt-8 flex md:flex-row flex-col max-w-xl gap-3 mb-2">
                  <input
                    value={email}
                    required
                    onChange={(e)=>setEmail(e.currentTarget.value)}
                    type="email"
                    placeholder= {t("HomePage.subscribe.placeholder")}
                    className="min-h-12 flex-1 rounded-full border border-white/10 bg-white px-5 text-slate-900 outline-none"
                  />
                  <Button
                    onClick={handleSubmitSubscribe}
                    className="rounded-full bg-main px-6 py-6 font-semibold text-white shadow-lg cursor-pointer transition hover:bg-main-light "
                  >
                    {loading 
                      ? <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div> 
                      : t("HomePage.subscribe.btnText")}
                  </Button>
                </div>
                <p className="text-center text-xs leading-relaxed text-accent-grey">
                  {t("HomePage.subscribe.bottomText")}
                </p>
              </div>
            </motion.div>
          </section>

          <section className="pb-10 lg:px-12 px-5 md:px-8 w-full bg-slate-50 ">
            <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="overflow-hidden">
                <iframe
                  title="Olympic Park Community Pharmacy Location"
                  src={mapUrl}
                  className="h-112.5 w-full border-0 rounded-2xl"
                  loading="lazy"
                  allowFullScreen
                />
              </div>

              <div className="shadow-md border border-accent-grey bg-linear-to-br from-blue-50 to-blue-100 rounded-2xl p-8">
                <h2 data-section-heading className="text-xl font-bold mb-4 text-left" style={{ color: '#205090' }}>{t("map.title")}</h2>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-main mt-1" />
                    <div className="text-left">
                      <p className="font-semibold text-gray-900">{location}</p>
                      <p className="text-sm text-gray-600">{province}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-main mt-1" />
                    <div className="text-left">
                      <p className="font-semibold text-gray-900">{pharmPhone}</p>
                      {/* <p className="text-sm text-gray-600">{t("map.callUs")}</p> */}
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Printer className="w-5 h-5 text-main " />
                    <div className="text-left">
                      <p className="font-semibold text-gray-900">{pharmFax}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-main mt-1" />
                    <div className="text-left">
                      <p className="font-semibold text-gray-900">{pharmEmail}</p>
                      <p className="text-sm text-gray-600">{t("map.emailUs")}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-main mt-1" />
                    <div className="text-left">
                      <p className="font-semibold text-gray-900">Mon-Fri: {open_mon_fri}</p>
                      <p className="text-sm text-gray-600">Sat: {open_sat}</p>
                      <p className="text-sm text-gray-600">Sun: {open_sun}, Holidays: Closed</p>
                    </div>
                  </div>
                </div>

                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full mt-6 inline-flex items-center justify-center rounded-full bg-main px-6 py-3 text-white font-semibold hover:bg-main-light transition"
                >
                  {t("map.btnText")}
                </a>
              </div>
            </div>
          </section>
        </main>

        {/* WhatsApp Floating Button */}
        <a
          href={`https://wa.me/${pharmWhatsApp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-xl transition hover:scale-105 hover:bg-green-600"
          aria-label="Chat on WhatsApp"
        >
          <img
            src='/whatsapp.svg'
            width={112}
            height={112}
            alt="chat on whatsapp"
            className='h-28 w-28'
          />
        </a>
        <Footer />
      </div>
    </>
  );
};

export default Index;
