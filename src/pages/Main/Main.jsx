import styles from './Main.module.css';
import AccountItem from '../../components/AccountItem/AccountItem';
import BottomNav from '../../components/BottomNav/BottomNav';

const ACCOUNT_DATA = [
    {
        id: 1,
        iconBg: '#e8f4ff',
        iconContent: `<svg width="26" height="26" viewBox="0 0 28 28"><circle cx="14" cy="14" r="14" fill="#4DA8FF"/><ellipse cx="11" cy="13" rx="5" ry="6" fill="white" transform="rotate(-15 11 13)"/><ellipse cx="17" cy="15" rx="4" ry="5" fill="#4DA8FF" transform="rotate(-15 17 15)"/></svg>`,
        name: '토스뱅크 통장',
        amount: '150,009원',
        showSend: true,
    },
    {
        id: 2,
        iconBg: '#8B6914',
        iconContent: `<svg width="42" height="42" viewBox="0 0 42 42"><circle cx="21" cy="21" r="21" fill="#8B6914"/><text x="21" y="26" text-anchor="middle" font-size="13" fill="#FFD700" font-weight="bold" font-family="serif">KB</text></svg>`,
        name: '달려라2030통장',
        amount: '73,820원',
        showSend: true,
    },
    {
        id: 3,
        iconBg: '#1428A0',
        iconContent: `<svg width="42" height="42" viewBox="0 0 42 42"><circle cx="21" cy="21" r="21" fill="#1428A0"/><text x="21" y="25" text-anchor="middle" font-size="10" fill="white" font-weight="bold">SAMSUNG</text></svg>`,
        name: '투자 모아보기 · 8개',
        amount: '90,000,000원',
        badge: '+12.5%',
        badgeColor: '#ff4040',
        showSend: false,
    },
];

const Main = () => {
    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div className={styles.logo}>
                    <svg width="28" height="28" viewBox="0 0 28 28">
                        <circle cx="14" cy="14" r="14" fill="#4DA8FF"/>
                        <ellipse cx="11" cy="13" rx="5" ry="6" fill="white" transform="rotate(-15 11 13)"/>
                        <ellipse cx="17" cy="15" rx="4" ry="5" fill="#4DA8FF" transform="rotate(-15 17 15)"/>
                    </svg>
                    <span className={styles.logoText}>toss</span>
                </div>
                <div className={styles.headerIcons}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="#ccc" strokeWidth="1.8" strokeLinejoin="round"/>
                        <circle cx="12" cy="9" r="2.5" stroke="#ccc" strokeWidth="1.8"/>
                    </svg>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                        <path d="M18 16v-5a6 6 0 0 0-12 0v5l-2 2h16l-2-2z" stroke="#ccc" strokeWidth="1.8" strokeLinejoin="round"/>
                        <path d="M10 19a2 2 0 0 0 4 0" stroke="#ccc" strokeWidth="1.8"/>
                    </svg>
                </div>
            </header>

            <section className={styles.section}>
                <div className={`${styles.card} ${styles.row}`}>
                    <span className={styles.cardTitle}>토스뱅크</span>
                    <span className={styles.chevron}>›</span>
                </div>
            </section>

            <section className={styles.section}>
                <div className={styles.card}>
                    {ACCOUNT_DATA.map((account) => (
                        <AccountItem
                            key={account.id}
                            iconBg={account.iconBg}
                            iconContent={account.iconContent}
                            name={account.name}
                            amount={account.amount}
                            badge={account.badge}
                            badgeColor={account.badgeColor}
                            showSend={account.showSend}
                        />
                    ))}
                    <p className={styles.moreLink}>내 계좌 · 대출 · 증권 · 포인트 보기 ›</p>
                </div>
            </section>

            <section className={styles.section}>
                <div className={styles.card}>
                    <div className={`${styles.spendRow} ${styles.row}`}>
                        <div className={styles.spendLeft}>
                            <div className={styles.cardIcon}>
                                <svg width="42" height="42" viewBox="0 0 42 42">
                                    <rect width="42" height="42" rx="10" fill="#e8f0e0"/>
                                    <rect x="6" y="16" width="22" height="14" rx="2" fill="#5a9e6f" transform="rotate(-5 6 16)"/>
                                    <rect x="10" y="14" width="22" height="14" rx="2" fill="#e8b84b" transform="rotate(3 10 14)"/>
                                </svg>
                            </div>
                            <div>
                                <p className={styles.spendLabel}>이번 달 소비</p>
                                <p className={styles.spendAmount}>125,000원</p>
                            </div>
                        </div>
                        <span className={styles.newBadge}>새 내역 1건</span>
                    </div>
                    <div className={styles.divider} />
                    <div className={`${styles.spendRow} ${styles.row}`} style={{ paddingTop: '14px' }}>
                        <div className={styles.spendLeft}>
                            <div className={styles.dBadge}>D-3</div>
                            <div>
                                <p className={styles.spendLabel}>3월 25일 낼 카드값</p>
                                <p className={styles.spendAmount}>921,000원</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className={styles.section}>
                <div className={`${styles.card} ${styles.row}`}>
                    <div className={styles.creditRow}>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <circle cx="10" cy="10" r="8" stroke="#3478f6" strokeWidth="1.8"/>
                            <path d="M6 10l3 3 5-5" stroke="#3478f6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <span className={styles.creditText}>내 신용 점수</span>
                    </div>
                    <span className={styles.chevron}>›</span>
                </div>
            </section>

            <section className={styles.quickSection}>
                <button className={styles.quickBtn}>계좌개설</button>
                <div className={styles.quickDivider} />
                <button className={styles.quickBtn}>카드발급</button>
                <div className={styles.quickDivider} />
                <button className={styles.quickBtn}>대출받기</button>
            </section>

            <BottomNav />
        </div>
    );
};

export default Main;
