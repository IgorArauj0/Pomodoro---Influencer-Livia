import style from './styles.module.css';

type ContainerProps = {
   children: React.ReactNode;
}

export function Container({ children }: ContainerProps) {
    return (
        <div className={style.conteiner}>
            <div className={style.content}>
                {children}
            </div>
        </div>
    );
}