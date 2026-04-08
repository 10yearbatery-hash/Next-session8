import styles from './AccountItem.module.css';

const AccountItem = ({ iconBg, iconContent, name, amount, badge, badgeColor, showSend }) => {
    return (
        <div className={styles.item}>
            <div
                className={styles.icon}
                style={{ backgroundColor: iconBg }}
                dangerouslySetInnerHTML={{ __html: iconContent }}
            />
            <div className={styles.info}>
                <p className={styles.name}>{name}</p>
                <p className={styles.amount}>
                    {amount}
                    {badge && (
                        <span className={styles.badge} style={{ color: badgeColor }}>
                            {badge}
                        </span>
                    )}
                </p>
            </div>
            {showSend && (
                <button className={styles.sendBtn}>송금</button>
            )}
        </div>
    );
};

export default AccountItem;
