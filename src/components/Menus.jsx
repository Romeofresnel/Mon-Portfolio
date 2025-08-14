import React, { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { Link, animateScroll as scroll, Events, scrollSpy } from 'react-scroll'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'

export default function Menus({ aff }) {
    const { t, i18n } = useTranslation();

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
        console.log('Toggle theme clicked!', theme); // Debug
        const newTheme = theme === "light" ? "dark" : "light";
        setTheme(newTheme);
        console.log('New theme set:', newTheme); // Debug

        // Déclencher un événement personnalisé pour notifier les autres composants
        window.dispatchEvent(new CustomEvent('themeChanged', {
            detail: { theme: newTheme }
        }));

        // Fermer le menu après changement de thème
        aff(false);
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

        // Fermer le menu après changement de langue
        aff(false);
    };

    const handleLanguageChange = (e) => {
        changeLanguage(e.target.value);
    };

    const handleMenuItemClick = (itemId) => {
        setActiveSection(itemId);
        // Fermer le menu après clic sur un item
        aff(false);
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

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [menuItems]); // Ajouter menuItems dans les dépendances

    // Variants pour les animations
    const containerVariants = {
        hidden: {
            opacity: 0,
            scale: 0.95
        },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                duration: 0.3,
                ease: "easeOut",
                staggerChildren: 0.1,
                delayChildren: 0.1
            }
        },
        exit: {
            opacity: 0,
            scale: 0.95,
            transition: {
                duration: 0.2,
                ease: "easeIn"
            }
        }
    };

    const linksVariants = {
        hidden: {
            y: -30,
            opacity: 0
        },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.4,
                ease: "easeOut",
                staggerChildren: 0.08
            }
        }
    };

    const linkItemVariants = {
        hidden: {
            y: -20,
            opacity: 0
        },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.3,
                ease: "easeOut"
            }
        }
    };

    const optionsVariants = {
        hidden: {
            y: 30,
            opacity: 0
        },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.4,
                ease: "easeOut",
                staggerChildren: 0.1
            }
        }
    };

    const optionItemVariants = {
        hidden: {
            y: 20,
            opacity: 0
        },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.3,
                ease: "easeOut"
            }
        }
    };

    return (
        <AnimatePresence>
            <motion.div
                className='menus-container'
                onClick={(e) => e.target === e.currentTarget && aff(false)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
            >
                <motion.div
                    className='container'
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                >
                    <motion.div
                        className='links'
                        variants={linksVariants}
                    >
                        <motion.p variants={linkItemVariants}>{t('Menu')}</motion.p>
                        <motion.ul variants={linksVariants}>
                            {menuItems.map((item, index) => (
                                <motion.li
                                    key={`${item.id}-${currentLanguage}`} // Clé unique avec langue
                                    className={activeSection === item.id ? 'active' : ''}
                                    variants={linkItemVariants}
                                    whileHover={{
                                        scale: 1.05,
                                        transition: { duration: 0.2 }
                                    }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <Link
                                        to={item.id}
                                        spy={true}
                                        smooth={true}
                                        offset={-70}
                                        duration={500}
                                        onSetActive={() => setActiveSection(item.id)}
                                        onClick={() => handleMenuItemClick(item.id)}
                                    >
                                        {item.name}
                                    </Link>
                                </motion.li>
                            ))}
                        </motion.ul>
                    </motion.div>

                    <motion.div
                        className='options'
                        variants={optionsVariants}
                    >
                        <motion.p variants={optionItemVariants}>{t('options')}</motion.p>
                        <motion.div
                            className='divise'
                            variants={optionsVariants}
                        >
                            <motion.div
                                className='langue'
                                variants={optionItemVariants}
                                whileHover={{
                                    scale: 1.02,
                                    transition: { duration: 0.2 }
                                }}
                            >
                                <span>{t('language')}</span>
                                <select
                                    name="langue"
                                    value={currentLanguage}
                                    onChange={handleLanguageChange}
                                >
                                    <option value="fr">{t('languages.french')}</option>
                                    <option value="en">{t('languages.english')}</option>
                                </select>
                            </motion.div>
                            <motion.div
                                className='theme'
                                variants={optionItemVariants}
                            >
                                <span>{t('theme')}</span>
                                <motion.div
                                    onClick={toggleTheme}
                                    whileHover={{
                                        scale: 1.1,
                                        rotate: 15,
                                        transition: { duration: 0.2 }
                                    }}
                                    whileTap={{
                                        scale: 0.95,
                                        rotate: -15,
                                        transition: { duration: 0.1 }
                                    }}
                                    style={{
                                        cursor: 'pointer',
                                        display: 'inline-block',
                                        padding: '4px'
                                    }}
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
                                                <Sun className="sun" size={20} />
                                            </motion.div>
                                        ) : (
                                            <motion.div
                                                key="moon"
                                                initial={{ rotate: -90, opacity: 0 }}
                                                animate={{ rotate: 0, opacity: 1 }}
                                                exit={{ rotate: 90, opacity: 0 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                <Moon size={20} />
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    )
}