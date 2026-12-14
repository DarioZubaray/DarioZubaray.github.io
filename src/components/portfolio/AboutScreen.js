import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export const AboutScreen = () => {
    const { t } = useTranslation();
    const sections = [1, 2, 3, 4, 5];

    return (
        <div className="card animate__animated animate__fadeIn">
            <div className="card-body">
                <h3 className="pb-3">{t('about.title')}</h3>

                { sections.map(n => (
                    <p key={'about-section-' + n} className="text-justify">
                        {t('about.section' + n)}
                    </p>
                )) }

                <Link to="/">
                    <button className="btn btn-secondary">{t('about.back')}</button>
                </Link>
            </div>
        </div>
    );
};
