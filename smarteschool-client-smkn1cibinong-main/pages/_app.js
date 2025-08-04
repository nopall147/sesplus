import "antd/dist/antd.css";
import "../styles/globals.scss";
import "../styles/scrollbar.scss";
import "../styles/SelectShare.scss";
import "react-datepicker/dist/react-datepicker.css";
import "react-toastify/dist/ReactToastify.css";
import "react-widgets/styles.css";
import "react-awesome-slider/dist/styles.css";
import "keen-slider/keen-slider.min.css";
import "react-circular-progressbar/dist/styles.css";
import "swiper/swiper.scss";
import "swiper/components/navigation/navigation.scss";
import "swiper/components/pagination/pagination.scss";
import "swiper/components/scrollbar/scrollbar.scss";
import "react-image-lightbox/style.css";
import { DefaultSeo } from "next-seo";
import { useEffect } from "react";
import Head from "next/head";
import NextNprogress from "nextjs-progressbar";
import "react-nestable/dist/styles/index.css";

// import Gleap from "gleap";

// import your default seo configuration
import SEO from "../next-seo.config";
import { AnimatePresence } from "framer-motion";
import { ToastContainer } from "react-toastify";
import toast, { Toaster } from "react-hot-toast";
import useNetworkError from "hooks/useNetworkError";
// import { setInterceptor } from "client/Axios";
import * as gtag from "../lib/gtag";
import { useRouter } from "next/router";
import Script from "next/script";

function MyApp({ Component, pageProps }) {
  const { networkErrorHandler, error, resetError } = useNetworkError();

  useEffect(() => {
    if (error && error.message) {
      toast.error(error.message);
      setTimeout(() => resetError(), 300);
    }
  }, [error]);

  const router = useRouter();

  useEffect(() => {
    const handleRouteChange = (url) => {
      gtag.pageview(url);
    };
    router.events.on("routeChangeComplete", handleRouteChange);
    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router.events]);

  // useEffect(() => {
  //   setInterceptor(networkErrorHandler);
  // }, []);

  // useEffect(() => {
  //   Gleap.initialize("lQhvToETBcdR8FxXpBt1rRRY4obGUxZl");
  // }, []);

  return (
    <>
      <DefaultSeo {...SEO} />
      <Script
        src="https://code.jquery.com/jquery-3.4.1.slim.min.js"
        integrity="sha384-J6qa4849blE2+poT4WnyKhv5vZF5SrPo0iEjwBvKU7imGFAV0wwj1yYfoRSJoZ+n"
        crossOrigin="anonymous"
      />
      <Script src="https://cdn.jsdelivr.net/npm/summernote@0.8.18/dist/summernote-lite.min.js" />
      <Script src="https://cdn.jsdelivr.net/npm/fullcalendar@5.5.1/main.min.js" />
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${gtag.GA_TRACKING_ID}`}
      />

      <Script
        id="gtag-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${gtag.GA_TRACKING_ID}', {
              page_path: window.location.pathname,
            });
          `,
        }}
      />
      <NextNprogress
        color="#96DAFF"
        startPosition={0.3}
        stopDelayMs={200}
        height="4"
      />
      <AnimatePresence mode="wait">
        <Component {...pageProps} />
      </AnimatePresence>
      <ToastContainer />
      <Toaster
        containerStyle={{
          zIndex: 10000000011,
        }}
      />
      <div id="shared-modal" />
      <div id="shared-modal-tautan-link" />
      {/* <Script src="http://maps.google.com/maps/api/js?sensor=false" /> */}
      <Script
        src="https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js"
        integrity="sha384-I7E8VVD/ismYTF4hNIPjVp/Zjvgyol6VFvRkX/vR+Vc4jQkC+hVqc2pM8ODewa9r"
        crossOrigin="anonymous"
      />
      {/* <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.3/js/bootstrap.min.js"
        integrity="sha384-0pUGZvbkm6XF6gxjEnlmuGrJXVbNuzT9qBBavbLwCsOGabYfZo0T0to5eqruptLy"
        crossOrigin="anonymous"
      /> */}
      <Script
        src="https://cdn.jsdelivr.net/npm/bootstrap@5.0.0-beta1/dist/js/bootstrap.bundle.min.js"
        integrity="sha384-ygbV9kiqUc6oa4msXn9868pTtWMgiQaeYH7/t7LECLbyPA2x65Kgf80OJFdroafW"
        crossOrigin="anonymous"
      />
      {/* <Script src="https://cdn.ckeditor.com/ckeditor5/27.1.0/classic/ckeditor.js" /> */}
      <Script src="/js/app.js" />
      <Script src="node_modules/browser-detect/dist/browser-detect.umd.js" />
      <Script src="https://cdn.jsdelivr.net/npm/promise-polyfill@8/dist/polyfill.min.js" />
      <Script
        id="MathJax-script"
        src="https://cdnjs.cloudflare.com/ajax/libs/mathjax/3.2.2/es5/tex-mml-chtml.min.js"
      />
      <Script src="https://unpkg.com/mathlive" />
    </>
  );
}

export default MyApp;
