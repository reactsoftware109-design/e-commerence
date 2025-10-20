import Header from "@/app/componets/header.jsx";
import Home from "@/app/componets/MainBanners.jsx";
import HomeTopUniform from "@/app/componets/TopProducts/Hometopproducts.jsx";
import Salepage from "@/app/SALENOW/page.jsx";
import AboutMarcha from "@/app/componets/AboutMaracha.jsx";
import Feedback from "@/app/componets/Feedback.jsx";
import Community from "@/app/componets/CommunitySection.jsx";
import Contactus from "@/app/componets/contactus.jsx";
export default function () {
  return (
    <>
      <Header />
      <Home />

      <HomeTopUniform />
      <Salepage />
      <AboutMarcha />
      <Feedback />
      <Community />
      <Contactus />
    </>
  );
}
