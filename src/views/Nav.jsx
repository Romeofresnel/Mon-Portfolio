import { Menu, Moon, Sun } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { Link, animateScroll as scroll, Events, scrollSpy } from 'react-scroll'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import picture from '/img/picture1.png'
import Menus from '../components/Menus'

export default function Nav({ ths }) {
    const { t, i18n } = useTranslation()
    const [aff, setAff] = useState(false)
    const [theme, setTheme] = useState(() => {
        // Vérifier localStorage en premier
        const savedTheme = localStorage.getItem("theme");
        if (savedTheme) return savedTheme;

        // Puis la préférence système
        if (window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
            return "dark";
        }

        return "light";
    });

    const [activeSection, setActiveSection] = useState('accueil');
    const [isScrolled, setIsScrolled] = useState(false);
    const [currentLanguage, setCurrentLanguage] = useState(i18n.language);

    // Menu items avec leurs IDs correspondants et traductions
    const menuItems = [
        { name: t('nav.home'), id: 'accueil' },
        { name: t('nav.about'), id: 'apropos' },
        { name: t('nav.skills'), id: 'competances' },
        { name: t('nav.projects'), id: 'projets' },
        { name: t('nav.contact'), id: 'contacts' }
    ];

    const toggleTheme = () => {
        const newTheme = theme === "light" ? "dark" : "light";
        setTheme(newTheme);

        // Déclencher un événement personnalisé pour notifier les autres composants
        window.dispatchEvent(new CustomEvent('themeChanged', {
            detail: { theme: newTheme }
        }));
    };

    // Fonction pour changer la langue
    const changeLanguage = (language) => {
        i18n.changeLanguage(language);
        setCurrentLanguage(language);
        localStorage.setItem('language', language);

        // Déclencher un événement pour notifier les autres composants
        window.dispatchEvent(new CustomEvent('languageChanged', {
            detail: { language }
        }));
    };

    // Variants pour les animations
    const navContainerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                duration: 0.3,
                staggerChildren: 0.15,
                delayChildren: 0.1
            }
        }
    };

    const logoVariants = {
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
                duration: 0.6,
                ease: "easeOut",
                type: "spring",
                bounce: 0.4
            }
        }
    };

    const titleVariants = {
        hidden: {
            y: -50,
            opacity: 0
        },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.5,
                ease: "easeOut"
            }
        }
    };

    const navigationVariants = {
        hidden: { opacity: 1 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3
            }
        }
    };

    const navItemVariants = {
        hidden: {
            y: 50,
            opacity: 0
        },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.4,
                ease: "easeOut"
            }
        }
    };

    const optionsVariants = {
        hidden: { opacity: 1 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.5
            }
        }
    };

    const optionItemVariants = {
        hidden: {
            y: -30,
            opacity: 0
        },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.4,
                ease: "easeOut"
            }
        }
    };

    const mobileMenuVariants = {
        hidden: {
            scale: 0,
            opacity: 0,
            rotate: -90
        },
        visible: {
            scale: 1,
            opacity: 1,
            rotate: 0,
            transition: {
                duration: 0.5,
                delay: 0.8,
                ease: "easeOut",
                type: "spring",
                bounce: 0.3
            }
        }
    };

    // Appliquer le thème et le sauvegarder
    useEffect(() => {
        document.body.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    // Écouter les changements de langue
    useEffect(() => {
        const handleLanguageChange = () => {
            setCurrentLanguage(i18n.language);
        };

        i18n.on('languageChanged', handleLanguageChange);

        return () => {
            i18n.off('languageChanged', handleLanguageChange);
        };
    }, [i18n]);

    // Configuration de React Scroll
    useEffect(() => {
        // Enregistrer les événements de scroll spy
        Events.scrollEvent.register('begin', (to, element) => {
            console.log('begin', to, element);
        });

        Events.scrollEvent.register('end', (to, element) => {
            console.log('end', to, element);
            setActiveSection(to);
        });

        // Activer scrollSpy
        scrollSpy.update();

        return () => {
            Events.scrollEvent.remove('begin');
            Events.scrollEvent.remove('end');
        };
    }, []);

    // Gestion du scroll manuel pour détecter la section active et le background
    useEffect(() => {
        const handleScroll = () => {
            const sections = menuItems.map(item => item.id);
            const scrollPosition = window.scrollY + 100; // Offset pour déclencher plus tôt

            // Vérifier si on est dans la section accueil pour le background
            const accueilSection = document.getElementById('accueil');
            if (accueilSection) {
                const accueilTop = accueilSection.offsetTop;
                const accueilBottom = accueilTop + accueilSection.offsetHeight;
                const currentScroll = window.scrollY;

                // La navbar est transparente si on est dans la section accueil
                // Elle devient bleue dès qu'on en sort (vers le haut ou le bas)
                setIsScrolled(currentScroll < accueilTop - 50 || currentScroll > accueilBottom - 100);
            }

            // Détection de la section active
            for (let i = sections.length - 1; i >= 0; i--) {
                const section = document.getElementById(sections[i]);
                if (section && section.offsetTop <= scrollPosition) {
                    setActiveSection(sections[i]);
                    break;
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Appel initial

        return () => window.removeEventListener('scroll', handleScroll);
    }, [menuItems]); // Ajouter menuItems dans les dépendances

    return (
        <>
            <motion.div
                className={`nav-container ${isScrolled ? 'scrolled' : ''}`}
                variants={navContainerVariants}
                initial="hidden"
                animate="visible"
            >
                <motion.div
                    className='logo-section'
                    variants={navContainerVariants}
                >
                    <motion.div
                        className='logo'
                        variants={logoVariants}
                        whileHover={{
                            scale: 1.1,
                            rotate: 5,
                            transition: { duration: 0.2 }
                        }}
                    >
                        <img src={picture} alt="Logo" />
                    </motion.div>
                    <motion.h2
                        variants={titleVariants}
                        whileHover={{
                            scale: 1.05,
                            color: "#4f46e5",
                            transition: { duration: 0.2 }
                        }}
                    >
                        RomDev
                    </motion.h2>
                </motion.div>

                <motion.div
                    className='navigation-section'
                    variants={navigationVariants}
                >
                    <motion.ul variants={navigationVariants}>
                        {menuItems.map((item, index) => (
                            <motion.li
                                key={`${item.id}-${currentLanguage}`} // Clé unique avec langue
                                className={activeSection === item.id ? 'active' : ''}
                                variants={navItemVariants}
                                whileHover={{
                                    scale: 1.05,
                                    y: -2,
                                    transition: { duration: 0.2 }
                                }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Link
                                    to={item.id}
                                    spy={true}
                                    smooth={true}
                                    offset={-70}
                                    duration={500}
                                    onSetActive={() => setActiveSection(item.id)}
                                    onClick={() => setActiveSection(item.id)}
                                >
                                    {item.name}
                                </Link>
                            </motion.li>
                        ))}
                    </motion.ul>
                </motion.div>

                <motion.div
                    className='option-section'
                    variants={optionsVariants}
                >
                    <motion.select
                        name="langue"
                        value={currentLanguage}
                        onChange={(e) => changeLanguage(e.target.value)}
                        variants={optionItemVariants}
                        whileHover={{
                            scale: 1.02,
                            transition: { duration: 0.2 }
                        }}
                        whileFocus={{
                            scale: 1.05,
                            transition: { duration: 0.2 }
                        }}
                    >
                        <option value="fr">{t('languages.french')}</option>
                        <option value="en">{t('languages.english')}</option>
                    </motion.select>

                    <motion.div
                        className='toggle-mode-section'
                        variants={optionItemVariants}
                        whileHover={{
                            scale: 1.2,
                            rotate: 15,
                            transition: { duration: 0.2 }
                        }}
                        whileTap={{
                            scale: 0.9,
                            rotate: -15,
                            transition: { duration: 0.1 }
                        }}
                        style={{ cursor: 'pointer' }}
                        onClick={toggleTheme}
                    >
                        <AnimatePresence mode="wait">
                            {theme === "light" ? (
                                <motion.div
                                    key="sun"
                                    initial={{ rotate: -90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: 90, opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <Sun className="sun" />
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="moon"
                                    initial={{ rotate: -90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: 90, opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <Moon />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>

                    {/* Animation séparée pour la barre mobile */}
                    <motion.div
                        className='bar'
                        onClick={() => aff ? setAff(false) : setAff(true)}
                        variants={mobileMenuVariants}
                        initial="hidden"
                        animate="visible"
                        whileHover={{
                            scale: 1.1,
                            transition: { duration: 0.3 }
                        }}
                        whileTap={{ scale: 0.9 }}
                        style={{ cursor: 'pointer' }}
                    >
                        <motion.div
                            animate={aff ? { rotate: 0 } : { rotate: 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <Menu />
                        </motion.div>
                    </motion.div>
                </motion.div>
            </motion.div>

            <AnimatePresence>
                {aff && <Menus aff={setAff} />}
            </AnimatePresence>
        </>
    )
}