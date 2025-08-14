import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Link as ScrollLink } from 'react-scroll' // Import de react-scroll
import {
    FaReact,
    FaNodeJs,
    FaHtml5,
    FaCss3Alt,
    FaSass,
    FaGit, FaGithub, FaPhp
} from 'react-icons/fa';
import {
    SiExpress,
    SiFigma,
    SiJavascript,
    SiMongodb,
    SiPostgresql,
    SiRedux,
    SiFramer,
    SiMysql
} from 'react-icons/si';

export default function Skills() {
    const { t, i18n } = useTranslation()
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

    const technologies = [
        { name: 'HTML5', icon: <FaHtml5 /> },
        { name: 'CSS3', icon: <FaCss3Alt /> },
        { name: 'JavaScript', icon: <SiJavascript /> },
        { name: 'React.js', icon: <FaReact /> },
        { name: 'Sass', icon: <FaSass /> },
        { name: 'Node.js', icon: <FaNodeJs /> },
        { name: 'Express.js', icon: <SiExpress /> },
        { name: 'MongoDB', icon: <SiMongodb /> },
        { name: 'PostgreSQL', icon: <SiPostgresql /> },
        { name: 'MySQL', icon: <SiMysql /> },
        { name: 'PHP', icon: <FaPhp /> },
        { name: 'Git', icon: <FaGit /> },
        { name: 'GitHub', icon: <FaGithub /> },
        { name: 'Figma', icon: <SiFigma /> },
        { name: 'Redux-toolkit', icon: <SiRedux />, class: 'frame' },
        { name: 'Framer Motion', icon: <SiFramer />, class: 'frame' },
    ];

    // Variants pour les animations
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3,
                delayChildren: 0.2
            }
        }
    };

    const titleVariants = {
        hidden: {
            y: -80,
            opacity: 0
        },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.8,
                ease: "easeOut",
                type: "spring",
                bounce: 0.4
            }
        }
    };

    const paragraphVariants = {
        hidden: {
            x: -100,
            opacity: 0
        },
        visible: {
            x: 0,
            opacity: 1,
            transition: {
                duration: 0.8,
                ease: "easeOut",
                delay: 0.3
            }
        }
    };

    const mobileSkillsVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.6
            }
        }
    };

    const skillItemVariants = {
        hidden: {
            scale: 0,
            opacity: 0,
            rotate: -180
        },
        visible: {
            scale: 1,
            opacity: 1,
            rotate: 0,
            transition: {
                duration: 0.5,
                ease: "easeOut",
                type: "spring",
                bounce: 0.6
            }
        }
    };

    const buttonVariants = {
        hidden: {
            y: 100,
            opacity: 0
        },
        visible: {
            y: -30,
            opacity: 1,
            transition: {
                duration: 0.8,
                ease: "easeOut",
                type: "spring",
                bounce: 0.3,
                delay: 1.2
            }
        }
    };

    useEffect(() => {
        const scroll = document.querySelectorAll(".infinite-scroll-skills");

        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            addAnimation();
        }

        function addAnimation() {
            scroll.forEach((scroller) => {
                scroller.setAttribute("data-animated", true);

                // Utiliser querySelector sur chaque scroller individuellement
                const ulScroller = scroller.querySelector(".scroller");
                const scrollerContent = Array.from(ulScroller.children);

                scrollerContent.forEach((item) => {
                    const duplicatedItem = item.cloneNode(true);
                    duplicatedItem.setAttribute('aria-hidden', true);
                    ulScroller.appendChild(duplicatedItem);
                });

                // Ajouter les événements de hover après la duplication
                addHoverEvents(ulScroller);
            });
        }

        function addHoverEvents(ulScroller) {
            const allItems = ulScroller.querySelectorAll('li');

            allItems.forEach((item) => {
                item.addEventListener('mouseenter', () => {
                    ulScroller.style.animationPlayState = 'paused';
                });

                item.addEventListener('mouseleave', () => {
                    ulScroller.style.animationPlayState = 'running';
                });
            });
        }

        // Nettoyage des événements lors du démontage du composant
        return () => {
            const allScrollers = document.querySelectorAll(".scroller");
            allScrollers.forEach((scroller) => {
                const items = scroller.querySelectorAll('li');
                items.forEach((item) => {
                    item.removeEventListener('mouseenter', () => { });
                    item.removeEventListener('mouseleave', () => { });
                });
            });
        };
    }, []); // useEffect s'exécute après le rendu

    return (
        <>
            <motion.div
                className='skills-container'
                id='competences'
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
            >
                <motion.div
                    className='top'
                    variants={titleVariants}
                >
                    <motion.h1
                        key={`skills-title-${currentLanguage}`} // Re-render lors du changement de langue
                        whileHover={{
                            scale: 1.05,
                            color: "#4f46e5",
                            transition: { duration: 0.3 }
                        }}
                    >
                        {t('skills.title')}
                    </motion.h1>
                </motion.div>

                <motion.div
                    className='bottom'
                    variants={containerVariants}
                >
                    <motion.p
                        variants={paragraphVariants}
                        key={`skills-description-${currentLanguage}`} // Re-render lors du changement de langue
                    >
                        {t('skills.description')}
                        <span>{t('skills.description2')}</span>
                    </motion.p>

                    <div className='scroll-skills'>
                        {/* Les infinite-scroll-skills restent sans animation Framer Motion */}
                        <div className='infinite-scroll-skills' data-direction='left'>
                            <ul className='scroller' style={{ listStyle: 'none', padding: 0 }}>
                                {technologies.map((tech, index) => (
                                    <li title={tech.name} key={`${tech.name}-left-${currentLanguage}`} style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                                        <span>{tech.icon}</span>
                                        <h3>{tech.name}</h3>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className='infinite-scroll-skills mont' data-direction='right'>
                            <ul className='scroller' style={{ listStyle: 'none', padding: 0 }}>
                                {technologies.map((tech, index) => (
                                    <li title={tech.name} key={`${tech.name}-right-${currentLanguage}`} style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                                        <span>{tech.icon}</span>
                                        <h3>{tech.name}</h3>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Animation uniquement pour .skills (version mobile) */}
                        <motion.div
                            className='skills'
                            variants={mobileSkillsVariants}
                        >
                            <motion.ul
                                style={{ listStyle: 'none', padding: 0 }}
                                variants={mobileSkillsVariants}
                            >
                                {technologies.map((tech, index) => (
                                    <motion.li
                                        title={tech.name}
                                        id={tech.class}
                                        key={`${tech.name}-mobile-${currentLanguage}`}
                                        style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}
                                        variants={skillItemVariants}
                                        whileHover={{
                                            scale: 1.1,
                                            rotate: 5,
                                            transition: { duration: 0.2 }
                                        }}
                                        whileTap={{
                                            scale: 0.95,
                                            rotate: -5,
                                            transition: { duration: 0.1 }
                                        }}
                                    >
                                        <motion.span
                                            whileHover={{
                                                rotate: 360,
                                                transition: { duration: 0.6 }
                                            }}
                                        >
                                            {tech.icon}
                                        </motion.span>
                                        <h3>{tech.name}</h3>
                                    </motion.li>
                                ))}
                            </motion.ul>
                        </motion.div>
                    </div>

                    {/* Bouton projets avec react-scroll */}
                    <ScrollLink
                        to="projets"
                        smooth={true}
                        duration={800}
                        offset={-100}
                        spy={true}
                        hashSpy={true}
                    >
                        <motion.button
                            variants={buttonVariants}
                            key={`skills-button-${currentLanguage}`} // Re-render lors du changement de langue
                            whileHover={{
                                scale: 1.05,
                                boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
                                transition: { duration: 0.2 }
                            }}
                            whileTap={{
                                scale: 0.98,
                                transition: { duration: 0.1 }
                            }}
                        >
                            {t('skills.projectsButton')}
                        </motion.button>
                    </ScrollLink>
                </motion.div>
            </motion.div>
        </>
    )
}