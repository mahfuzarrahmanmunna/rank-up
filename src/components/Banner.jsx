// Banner.jsx
import { loadStripe } from "@stripe/stripe-js";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

const stripePromise = loadStripe("your-publishable-key-here");

const slides = [
    {
        image: "https://i.ibb.co.com/zWBSP1jz/pexels-aedrian-10653886.jpg",
        heading: "Boost Your Rankings with RankUp ⚡",
        subheading: "Track, compete, and dominate your leaderboard.",
    },
    {
        image: "https://i.ibb.co.com/LDF7y9C9/pexels-weekendplayer-186461.jpg",
        heading: "Streamlined Performance Monitoring",
        subheading: "Easily monitor team and user performance in real time.",
    },
    {
        image: "https://i.ibb.co.com/CcymGCV/pexels-goumbik-574077.jpg",
        heading: "Join the Competition",
        subheading: "Engage users with gamified performance tracking.",
    },
];

const Banner = () => {
    const handleSubscribe = async () => {
        const stripe = await stripePromise;
        const { error } = await stripe.redirectToCheckout({
            lineItems: [
                {
                    price: "price_1234567890", // Replace with your actual Stripe price ID
                    quantity: 1,
                },
            ],
            mode: "subscription",
            successUrl: `${window.location.origin}/success`,
            cancelUrl: `${window.location.origin}/cancel`,
        });

        if (error) console.error(error);
    };

    return (
        <div className="relative w-full h-[700px] overflow-hidden">
            <Swiper
                modules={[Autoplay, EffectFade, Pagination]}
                effect="fade"
                autoplay={{ delay: 5000 }}
                loop={true}
                pagination={{ clickable: true }}
                className="h-full"
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={index}>
                        <div className="relative w-full h-full">
                            {/* Blurred Background */}
                            <div
                                className="absolute inset-0 bg-cover bg-center filter blur-sm scale-105"
                                style={{ backgroundImage: `url(${slide.image})` }}
                            ></div>

                            {/* Optional Dark Overlay */}
                            <div className="absolute inset-0 bg-black opacity-40"></div>

                            {/* Content */}
                            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
                                <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">{slide.heading}</h2>
                                <p className="text-lg md:text-xl mb-6 text-white">{slide.subheading}</p>
                                <button
                                    onClick={handleSubscribe}
                                    className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded text-white font-semibold transition"
                                >
                                    Subscribe Now
                                </button>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default Banner;
