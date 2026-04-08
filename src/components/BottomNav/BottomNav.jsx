import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './BottomNav.module.css';

const NAV_ITEMS = [
    { label: '홈', path: '/' },
    { label: '혜택', path: '/benefit' },
    { label: '토스페이', path: '/pay' },
    { label: '주식', path: '/stocks' },
    { label: '전체', path: '/all' },
];

const BottomNav = () => {
    const [activeTab, setActiveTab] = useState('홈');
    const navigate = useNavigate();

    const handleTabClick = (item) => {
        setActiveTab(item.label);
        navigate(item.path);
    };

    return (
        <nav className={styles.nav}>
            {NAV_ITEMS.map((item) => (
                <button
                    key={item.label}
                    className={`${styles.navItem} ${activeTab === item.label ? styles.active : ''}`}
                    onClick={() => handleTabClick(item)}
                >
                    <span className={styles.navLabel}>{item.label}</span>
                </button>
            ))}
        </nav>
    );
};

export default BottomNav;
