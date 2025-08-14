import React, { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Link as ScrollLink } from 'react-scroll' // Import de react-scroll
import fs from '/img/ps.jpg'

export default function About() {
    const { t, i18n } = useTranslation()
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, amount: 0.3 })
    const [currentLanguage, setCurrentLanguage] = useState(i18n.language)

    // Écouter les changements de langue
    useEffect(() => {
        const handleLanguageChange = (event) => {
            setCurrentLanguage(event.detail.language);
        };

        window.addEventListener('languageChanged', handleLanguageChange);

        // Écouter aussi les changements directs d'i18n
        const handleI18nLanguageChange = () => {
            setCurrentLanguage(i18n.language);
        };

        i18n.on('languageChanged', handleI18nLanguageChange);

        return () => {
            window.removeEventListener('languageChanged', handleLanguageChange);
            i18n.off('languageChanged', handleI18nLanguageChange);
        };
    }, [i18n]);

    // Variantes d'animation pour le titre
    const titleVariants = {
        hidden: {
            opacity: 0,
            y: -80
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut"
            }
        }
    }

    // Variantes pour le cadre principal avec image
    const frameVariants = {
        hidden: {
            opacity: 0,
            x: -150
        },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.9,
                ease: "easeOut",
                delay: 0.5
            }
        }
    }

    // Variantes pour le cadre décoratif
    const decorFrameVariants = {
        hidden: {
            opacity: 0,
            scale: 0.8,
            x: -50
        },
        visible: {
            opacity: 1,
            scale: 1,
            x: 0,
            transition: {
                duration: 0.7,
                ease: "easeOut",
                delay: 1.2
            }
        }
    }

    // Variantes pour le texte
    const textVariants = {
        hidden: {
            opacity: 0,
            x: 100,
            scale: 0.95
        },
        visible: {
            opacity: 1,
            x: 0,
            scale: 1,
            transition: {
                duration: 0.8,
                ease: "easeOut",
                delay: 1.5
            }
        }
    }

    // Variantes pour le bouton
    const buttonVariants = {
        hidden: {
            opacity: 0,
            y: 60
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut",
                delay: 2.0
            }
        }
    }

    // Conteneur principal
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                duration: 0.3
            }
        }
    }

    return (
        <>
            <motion.div
                className='about-container'
                id='apropos'
                ref={ref}
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
            >
                <div className='top'>
                    <motion.h1
                        variants={titleVariants}
                        key={`about-title-${currentLanguage}`} // Re-render lors du changement de langue
                    >
                        {t('about.title')}
                    </motion.h1>
                </div>

                <div className='bottom'>
                    <div className='about-pic'>
                        <motion.div
                            className='cadre-deco-about'
                            variants={frameVariants}
                        >
                            <img src={fs} alt={t('about.title')} />
                        </motion.div>

                        <motion.div
                            className='cadre-deco-about1'
                            variants={decorFrameVariants}
                        >
                        </motion.div>
                    </div>

                    <div className='about-text'>
                        <motion.div
                            variants={textVariants}
                            key={`about-text-${currentLanguage}`} // Re-render lors du changement de langue
                        >
                            <p
                                dangerouslySetInnerHTML={{
                                    __html: t('about.description')
                                }}
                            />
                            <p
                                dangerouslySetInnerHTML={{
                                    __html: t('about.description2')
                                }}
                                style={{ marginTop: '1rem' }}
                            />
                        </motion.div>

                        {/* Bouton compétences avec react-scroll */}
                        <ScrollLink
                            to="competances"
                            smooth={true}
                            duration={800}
                            offset={-100}
                            spy={true}
                            hashSpy={true}
                        >
                            <motion.button
                                variants={buttonVariants}
                                key={`about-button-${currentLanguage}`} // Re-render lors du changement de langue
                                whileHover={{
                                    scale: 1.05,
                                    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
                                    transition: { duration: 0.2 }
                                }}
                                whileTap={{
                                    scale: 0.95,
                                    transition: { duration: 0.1 }
                                }}
                            >
                                {t('about.skillsButton')}
                            </motion.button>
                        </ScrollLink>
                    </div>
                </div>
            </motion.div>
        </>
    )
}