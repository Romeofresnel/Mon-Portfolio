import React, { useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { saveAs } from 'file-saver'
import { Link as ScrollLink } from 'react-scroll' // Import de react-scroll
import picture from '/img/picture1.png'
import pic from '/img/pic.png'
import { Mail } from 'lucide-react'
import pictures from '/img/nang.png'

export default function Home({ ths }) {
    const { t, i18n } = useTranslation()
    const [theme, setTheme] = useState(() => {
        // Initialiser avec la valeur du localStorage
        const savedTheme = localStorage.getItem("theme");
        return savedTheme || "light";
    })

    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, amount: 0.2 })

    // Écouter les changements de thème et de langue en temps réel
    useEffect(() => {
        // Fonction pour gérer les changements de localStorage
        const handleStorageChange = () => {
            const currentTheme = localStorage.getItem("theme");
            if (currentTheme) {
                setTheme(currentTheme);
            }
        };

        // Écouter les changements de localStorage
        window.addEventListener('storage', handleStorageChange);

        // Écouter aussi les changements directs (custom event)
        const handleThemeChange = (event) => {
            setTheme(event.detail.theme);
        };

        const handleLanguageChange = (event) => {
            // Forcer le re-render lors du changement de langue
            // Le composant se mettra à jour automatiquement grâce à useTranslation
        };

        window.addEventListener('themeChanged', handleThemeChange);
        window.addEventListener('languageChanged', handleLanguageChange);

        // Vérifier le thème initial
        handleStorageChange();

        // Nettoyer les listeners
        return () => {
            window.removeEventListener('storage', handleStorageChange);
            window.removeEventListener('themeChanged', handleThemeChange);
            window.removeEventListener('languageChanged', handleLanguageChange);
        };
    }, []);

    // Fonction pour télécharger le CV - CORRIGÉE
    const handleDownloadCVSimple = (e) => {
        // Empêcher absolument tous les comportements par défaut
        if (e) {
            e.preventDefault()
            e.stopPropagation()
        }

        try {
            // Nom du fichier en fonction de la langue
            const fileName = i18n.language === 'en'
                ? 'CV-Nnang-Moumbe-Romeo-FullStack-Developer.pdf'
                : 'CV-Nnang-Moumbe-Romeo-Developpeur-FullStack.pdf';

            // Créer le lien de téléchargement
            const link = document.createElement('a')
            link.href = '/CV-Nnang-Moumbe-Romeo-Fresnel-Developpeur-fullStack.pdf'
            link.download = fileName
            link.style.display = 'none'

            // Ajouter au DOM, cliquer, puis supprimer
            document.body.appendChild(link)
            link.click()

            // Nettoyer après un délai
            setTimeout(() => {
                if (document.body.contains(link)) {
                    document.body.removeChild(link)
                }
            }, 100)

            console.log('CV téléchargé avec succès')
        } catch (error) {
            console.error('Erreur lors du téléchargement du CV:', error)
            alert(t('common.error'))
        }

        // Retourner false pour plus de sécurité
        return false
    }

    // Variantes d'animation pour différents éléments
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3
            }
        }
    }

    const imageVariants = {
        hidden: {
            opacity: 0,
            scale: 0.8
        },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                duration: 0.8,
                ease: "easeOut"
            }
        }
    }

    const titleVariants = {
        hidden: {
            opacity: 0,
            x: -100
        },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut",
                delay: 0.5
            }
        }
    }

    const paragraphVariants = {
        hidden: {
            opacity: 0,
            x: -50,
            scale: 0.95
        },
        visible: {
            opacity: 1,
            x: 0,
            scale: 1,
            transition: {
                duration: 0.7,
                ease: "easeOut",
                delay: 0.8
            }
        }
    }

    const iconContainerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                delay: 1.1,
                staggerChildren: 0.1
            }
        }
    }

    const iconVariants = {
        hidden: {
            opacity: 0,
            y: 20,
            scale: 0.8
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.5,
                ease: "easeOut"
            }
        }
    }

    const buttonContainerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                delay: 1.5,
                staggerChildren: 0.2
            }
        }
    }

    const buttonVariants = {
        hidden: {
            opacity: 0,
            y: 50
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    }

    const frameVariants = {
        hidden: {
            opacity: 0,
            y: -100
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut",
                delay: 1.8
            }
        }
    }

    const mainImageVariants = {
        hidden: {
            opacity: 0,
            scale: 0.3
        },
        visible: {
            opacity: 1,
            scale: 1.25,
            transition: {
                duration: 1,
                ease: "easeOut",
                delay: 2.2
            }
        }
    }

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
                delay: 2.8
            }
        }
    }

    return (
        <>
            <motion.div
                className='home-container'
                id='accueil'
                ref={ref}
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
            >
                <div className='text-container'>
                    <div className='picture-deco'>
                        {theme === 'dark' ? (
                            <motion.img
                                src={pic}
                                alt=""
                                className='pov'
                                variants={imageVariants}
                                key={`dark-image-${i18n.language}`} // Clé avec langue
                            />
                        ) : (
                            <motion.img
                                src={picture}
                                alt=""
                                variants={imageVariants}
                                key={`light-image-${i18n.language}`} // Clé avec langue
                            />
                        )}
                    </div>

                    <div className='text-container'>
                        <motion.div
                            className='title'
                            variants={titleVariants}
                            key={`title-${i18n.language}`} // Re-render lors du changement de langue
                        >
                            <h1>
                                {t('home.title')}
                                <span>. {t('home.subtitle')}</span>
                            </h1>

                            <motion.p
                                variants={paragraphVariants}
                                key={`description-${i18n.language}`} // Re-render lors du changement de langue
                            >
                                {t('home.description')}
                            </motion.p>
                        </motion.div>

                        <motion.div
                            className='link-container'
                            variants={iconContainerVariants}
                        >
                            <motion.a href="https://mail.google.com/mail/?view=cm&fs=1&to=romeofresnel@gmail.com" title={t('home.socialLinks.gmail')} variants={iconVariants}>
                                <i className='fas fa-envelope'></i>
                            </motion.a>
                            <motion.a href="https://www.linkedin.com/in/roméo-fresnel-n-nang-moumbe-961995279" title={t('home.socialLinks.linkedin')} variants={iconVariants}>
                                <i className='fab fa-linkedin-in'></i>
                            </motion.a>
                            <motion.a href="https://wa.me/237692385960?text=Bonjour%20je%20souhaite%20plus%20d'informations" title={t('home.socialLinks.whatsapp')} variants={iconVariants}>
                                <i className='fab fa-whatsapp'></i>
                            </motion.a>
                            <motion.a href="https://github.com/Romeofresnel" title={t('home.socialLinks.github')} variants={iconVariants}>
                                <i className='fab fa-github'></i>
                            </motion.a>
                            <motion.a href="#" title={t('home.socialLinks.twitter')} variants={iconVariants}>
                                <i className='fab fa-twitter'></i>
                            </motion.a>
                        </motion.div>

                        <motion.div
                            className='boutons-actions'
                            variants={buttonContainerVariants}
                        >
                            <motion.button
                                variants={buttonVariants}
                                type="button"
                                onClick={handleDownloadCVSimple}
                                onMouseDown={(e) => e.preventDefault()}
                                key={`download-btn-${i18n.language}`} // Re-render lors du changement de langue
                            >
                                {t('home.downloadCV')}
                            </motion.button>

                            {/* Bouton contact avec react-scroll */}
                            <ScrollLink
                                to="contacts"
                                smooth={true}
                                duration={800}
                                offset={-100}
                                spy={true}
                                hashSpy={true}
                            >
                                <motion.button
                                    variants={buttonVariants}
                                    type="button"
                                    key={`contact-btn-${i18n.language}`} // Re-render lors du changement de langue
                                >
                                    {t('home.contactUs')}
                                </motion.button>
                            </ScrollLink>
                        </motion.div>
                    </div>
                </div>

                <div className='illustrate-container'>
                    <motion.div
                        className='cadre-deco'
                        variants={frameVariants}
                    >
                        <motion.img
                            src={pictures}
                            alt="picture"
                            variants={mainImageVariants}
                        />
                    </motion.div>

                    <motion.div
                        className='cadre-deco1'
                        variants={decorFrameVariants}
                    >
                    </motion.div>
                </div>
            </motion.div>
        </>
    )
}