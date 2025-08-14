import React from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import Slider from '../components/Slider'

export default function Projet() {
    const { t } = useTranslation();

    const projects = [
        {
            id: 1,
            name: "Mboa-Care",
            image: "/img/mboa-care.png",
            description: t('projects.mboaCare.description'),
            link: "https://mbo-care.onrender.com/",
            linkGitHub: "https://github.com/Romeofresnel/Mbo-Care",
            techno: ["react", "nodejs", "mongodb", "express", "sass"]
        },
        {
            id: 2,
            name: "Blue-Stock",
            image: "/img/blue-stock.png",
            description: t('projects.blueStock.description'),
            link: "https://blue-stack.onrender.com/",
            linkGitHub: "https://github.com/Romeofresnel/Blue-Stack",
            techno: ["react", "nodejs", "PostgreSQL", "express", "sass"]
        },
        {
            id: 3,
            name: "Gic-Bonus",
            image: "/img/gic.png",
            description: t('projects.gicBonus.description'),
            link: "https://gic-bonus-web.vercel.app/",
            linkGitHub: "https://github.com/Romeofresnel/Gic-bonus-web",
            techno: ["react", "sass"]
        },
        {
            id: 4,
            name: t('projects.vitrineStage.name'),
            image: "/img/vitrine.png",
            description: t('projects.vitrineStage.description'),
            link: "https://site-vitrine-stage.onrender.com/",
            linkGitHub: "https://github.com/Romeofresnel/site-vitrine-stage",
            techno: ["HTML5", "CSS3"]
        },
        {
            id: 5,
            name: "API Mboa-Care",
            image: "/img/api.png",
            description: t('projects.apiMboaCare.description'),
            link: "https://mboa-care-api.onrender.com/",
            linkGitHub: "https://github.com/Romeofresnel/Mboa-Care-API",
            techno: ["nodejs", "mongodb", "express"]
        },
        {
            id: 6,
            name: "API Blue-Stock",
            image: "/img/api.png",
            description: t('projects.apiBlueStock.description'),
            link: "https://api-sgbd.onrender.com/",
            linkGitHub: "https://github.com/Romeofresnel/Api-sgbd",
            techno: ["nodejs", "PostgreSQL", "express"]
        },
    ]

    return (
        <>
            <div className='projets-container' id='projets'>
                <div className='top'>
                    <motion.h1
                        initial={{ y: -100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{
                            duration: 0.8,
                            ease: "easeOut",
                            delay: 0.2
                        }}
                    >
                        {t('projects.title')}
                    </motion.h1>
                </div>
                <div className='bottom'>
                    <Slider sliders={projects} />
                </div>
            </div>
        </>
    )
}