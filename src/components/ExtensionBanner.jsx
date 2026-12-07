const EXTENSION_URL = 'https://nalo.ge/ru/extension/';

export default function ExtensionBanner() {
    return (
        <a
            className='extension-banner'
            href={EXTENSION_URL}
            target='_blank'
            rel='noopener noreferrer'
        >
            <span className='extension-banner-kicker'>
                <img
                    src={`${import.meta.env.BASE_URL}nalo-48.png`}
                    alt=''
                    width='32'
                    height='32'
                />
                nalo.ge
            </span>
            <span className='extension-banner-title'>
                Тот же функционал, но удобнее!
            </span>
            <ul className='extension-banner-list'>
                <li>Журнал доходов по курсу НБГ</li>
                <li>Декларация 1%</li>
                <li>Оплата налога</li>
                <li>Перевод rs.ge на 5 языков</li>
            </ul>
            <span className='extension-banner-cta'>
                Открыть расширение
                <svg className='extension-banner-arrow' viewBox='0 0 20 20' aria-hidden='true'>
                    <path d='M4 10h11m-4.5-4.5L15 10l-4.5 4.5' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' />
                </svg>
            </span>
        </a>
    );
}
