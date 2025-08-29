import { useEffect } from 'react';
import { IoMdInformationCircle } from 'react-icons/io';
import { FaHandsHelping, FaRegAddressCard, FaBuilding, FaCogs, FaPhone, FaMapMarkerAlt, FaWatchmanMonitoring } from 'react-icons/fa';
import { MdWork, MdMiscellaneousServices, MdEngineering, MdVerified } from 'react-icons/md';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';

const Navigation = () => {
    const { t } = useTranslation();
    const location = useLocation();

    useEffect(() => {
        
        if (location.hash) {
            const element = document.querySelector(location.hash);
            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth' });
                }, 100); 
            }
        }
    }, [location]); 

    return [
        { id: 'company-info', title: t('companyOverviewTitle'), url: '/#company-info', icon: <FaBuilding className="text-blue-500" /> },
        { id: 'mission', title: t('missionTitle'), url: '/#mission', icon: <FaHandsHelping className="text-yellow-500" /> },
        { id: 'offerings', title: t('offeringsDescription'), url: '/#offerings', icon: <MdMiscellaneousServices className="text-yellow-500" /> },
        { id: 'values', title: t('valuesDescription'), url: '/#values', icon: <FaRegAddressCard className="text-orange-500" /> },
        { id: 'contact-us', title: t('contactUs'), url: '/contact', icon: <FaPhone className="text-red-500" /> },
        { id: 'our-works', title: t('ourWorks'), url: '/works', icon: <MdWork className="text-purple-500" /> },
        { id: 'about', title: t('aboutUs'), url: '/about', icon: <IoMdInformationCircle className="text-gray-500" /> },
        { id: 'ProductsServices', title: t('works.productsAndServices.title'), url: '/works#ProductsServices', icon: <MdEngineering className="text-green-500" /> },
        { id: 'EquipementControle', title: t('works.EquipementsAndControle.title'), url: '/works#Equipements', icon: <FaCogs className="text-green-500" /> },
        { id: 'References', title: t('works.references.title'), url: '/works#References', icon: <MdVerified className="text-green-500" /> },
        { id: 'location', title: t('contact.location.title'), url: '/contact#location', icon: <FaMapMarkerAlt className="text-green-500" /> },
        { id: 'Time', title: t('contact.time'), url: '/about#Time', icon: <FaWatchmanMonitoring className="text-green-500" /> }
    ];
};

export default Navigation;

