
import { HistoryIcon, HomeIcon, MoonIcon, SettingsIcon, SunIcon } from 'lucide-react';
import styles from './styles.module.css';
import { useState, useEffect } from 'react';

type AvailableThemes = 'light' | 'dark';


export function Menu() {

  const [theme, setTheme] = useState<AvailableThemes>(() => {
  const storegeTheme = localStorage.getItem('theme') as AvailableThemes || 'dark';

  return storegeTheme;
  });


  const nextThemeIcon = {
    dark: <SunIcon />,
    light: <MoonIcon />,
  }

  function handleThemeChange(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    
    setTheme(prevTheme => {
        const nextTheme = prevTheme === 'dark' ? 'light' : 'dark';
        return nextTheme;
    });

  }

   useEffect(() => { 
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    // return () => {
    //     console.log('cleanup');
    //     // Aqui você pode realizar qualquer limpeza necessária, como remover event listeners ou cancelar timers, se houver algum.
    // };
   }, [theme]); 


    return (
        <nav className={styles.menu}>
            <a href="#" className={styles.menuLink} aria-label="Home" title="Home">
                <HomeIcon size={24} />
            </a>

            <a href="#" className={styles.menuLink} aria-label="Ver histórico" title="Ver histórico">
                <HistoryIcon size={24} />
            </a>

            <a href="#" className={styles.menuLink} aria-label="Configurações" title="Configurações">
                <SettingsIcon size={24} />
            </a>

            <a href="#" className={styles.menuLink} aria-label="Mudar tema" title="Mudar tema" onClick={handleThemeChange}>
                {nextThemeIcon[theme]}
            </a>

        </nav>
    );
}

// eles ainda não aparecem, os únicos que não aparecem são os do components Menu