import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Navigation, Pagination, EffectCoverflow, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/swiper-bundle.css';
import { Link2 } from 'lucide-react';
import { BsGithub } from 'react-icons/bs';
import 'swiper/scss';
import 'swiper/scss/navigation';
import 'swiper/scss/pagination';

export default function Slider({ sliders }) {
    // Variants pour les animations des éléments du slide
    const slideContentVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1
            }
        }
    }

    const imageVariants = {
        hidden: {
            scale: 0.8,
            opacity: 0,
            rotateY: -30
        },
        visible: {
            scale: 1,
            opacity: 1,
            rotateY: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut",
                type: "spring"
            }
        }
    }

    const titleVariants = {
        hidden: {
            y: -30,
            opacity: 0
        },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    }

    const linkVariants = {
        hidden: {
            x: -20,
            opacity: 0
        },
        visible: {
            x: 0,
            opacity: 1,
            transition: {
                duration: 0.5,
                ease: "easeOut"
            }
        }
    }

    const descriptionVariants = {
        hidden: {
            y: 20,
            opacity: 0
        },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.7,
                ease: "easeOut"
            }
        }
    }

    const techListVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3
            }
        }
    }

    const techItemVariants = {
        hidden: {
            scale: 0,
            opacity: 0
        },
        visible: {
            scale: 1,
            opacity: 1,
            transition: {
                duration: 0.4,
                ease: "easeOut",
                type: "spring",
                bounce: 0.6
            }
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <Swiper
                modules={[Navigation, Pagination, EffectCoverflow, Autoplay]}
                effect="coverflow"
                grabCursor={true}
                slidesPerView={1}
                centeredSlides={true}
                loop={true}
                spaceBetween={30}
                speed={800}
                watchSlidesProgress={true}
                coverflowEffect={{
                    rotate: 30,
                    stretch: 0,
                    depth: 100,
                    modifier: 1,
                    slideShadows: false,
                }}
                autoplay={{
                    delay: 5000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                    reverseDirection: false,
                }}
                pagination={{
                    clickable: true,
                    dynamicBullets: true,
                }}
                navigation={true}
                breakpoints={{
                    320: {
                        slidesPerView: 1,
                        spaceBetween: 10,
                        coverflowEffect: {
                            rotate: 0,
                            stretch: 0,
                            depth: 50,
                            modifier: 1,
                            slideShadows: false,
                        },
                    },
                    480: {
                        slidesPerView: 1,
                        spaceBetween: 15,
                        coverflowEffect: {
                            rotate: 15,
                            stretch: 0,
                            depth: 75,
                            modifier: 1,
                            slideShadows: false,
                        },
                    },
                    768: {
                        slidesPerView: 1,
                        spaceBetween: 20,
                        coverflowEffect: {
                            rotate: 30,
                            stretch: 0,
                            depth: 100,
                            modifier: 1,
                            slideShadows: false,
                        },
                    },
                    1024: {
                        slidesPerView: 1,
                        spaceBetween: 30,
                        coverflowEffect: {
                            rotate: 50,
                            stretch: 0,
                            depth: 100,
                            modifier: 1,
                            slideShadows: false,
                        },
                    },
                }}
                onSlideChange={() => console.log('slide change')}
                onSwiper={(swiper) => console.log(swiper)}
            >
                {sliders.map((slider) => (
                    <SwiperSlide key={slider.id}>
                        <motion.div
                            className='projet-count'
                            style={{
                                backgroundImage: `url(${slider.image})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                borderRadius: 15,
                                margin: '0 auto',
                                maxWidth: '100%',
                                transform: 'translateX(0)',
                            }}
                            whileHover={{
                                scale: 1.01,
                                boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                                transition: { duration: 0.3 }
                            }}
                        >
                            <motion.div
                                className='blur'
                                variants={slideContentVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.3 }}
                            >
                                <motion.div
                                    className='left'
                                    variants={imageVariants}
                                >
                                    <motion.div
                                        className='image-projet'
                                        whileHover={{
                                            scale: 1.05,
                                            rotate: 2,
                                            transition: { duration: 0.3 }
                                        }}
                                    >
                                        <img src={slider.image} alt="" />
                                    </motion.div>
                                </motion.div>

                                <motion.div
                                    className='rigth'
                                    variants={slideContentVariants}
                                >
                                    <motion.div
                                        className='top'
                                        variants={slideContentVariants}
                                    >
                                        <motion.h2
                                            variants={titleVariants}
                                            whileHover={{
                                                scale: 1.05,
                                                color: "#4f46e5",
                                                transition: { duration: 0.2 }
                                            }}
                                        >
                                            {slider.name}
                                        </motion.h2>

                                        <motion.p variants={linkVariants}>
                                            <motion.div
                                                whileHover={{ rotate: 5 }}
                                                style={{ display: 'inline-block' }}
                                            >
                                                <Link2 />
                                            </motion.div>
                                            <motion.a
                                                href={slider.link}
                                                whileHover={{
                                                    color: "#4f46e5",
                                                    textDecoration: "underline",
                                                    transition: { duration: 0.2 }
                                                }}
                                            >
                                                {slider.link}
                                            </motion.a>
                                        </motion.p>

                                        <motion.p variants={linkVariants}>
                                            <motion.div
                                                whileHover={{ rotate: 360, scale: 1.2 }}
                                                style={{ display: 'inline-block' }}
                                                transition={{ duration: 0.6 }}
                                            >
                                                <BsGithub />
                                            </motion.div>
                                            <motion.a
                                                href={slider.linkGitHub}
                                                whileHover={{
                                                    color: "#4f46e5",
                                                    textDecoration: "underline",
                                                    transition: { duration: 0.2 }
                                                }}
                                            >
                                                {slider.linkGitHub}
                                            </motion.a>
                                        </motion.p>
                                    </motion.div>

                                    <motion.div
                                        className='middle'
                                        variants={descriptionVariants}
                                    >
                                        <motion.p
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ duration: 0.8, delay: 0.4 }}
                                        >
                                            {slider.description}
                                        </motion.p>
                                    </motion.div>

                                    <motion.div
                                        className='bottom'
                                        variants={techListVariants}
                                    >
                                        <motion.ul variants={techListVariants}>
                                            {slider.techno.map((tech, index) => (
                                                <motion.li
                                                    key={index}
                                                    variants={techItemVariants}
                                                    whileHover={{
                                                        scale: 1.1,
                                                        backgroundColor: "#4f46e5",
                                                        color: "white",
                                                        transition: { duration: 0.2 }
                                                    }}
                                                >
                                                    #{tech}
                                                </motion.li>
                                            ))}
                                        </motion.ul>
                                    </motion.div>
                                </motion.div>
                            </motion.div>
                        </motion.div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </motion.div>
    )
}