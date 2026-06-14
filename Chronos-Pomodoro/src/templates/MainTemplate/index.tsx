// Importação dos componentes reutilizáveis
import { Container } from "../../components/Container"; // Componente wrapper para centralização e espaçamento
import { Footer } from "../../components/Footer"; // Rodapé da aplicação
import { Logo } from "../../components/Logo"; // Logo do Chronos Pomodoro
import { Menu } from "../../components/Menu"; // Menu de navegação

// Define o tipo de props para o template
type MainTemplateProps = {
    children: React.ReactNode; // Conteúdo dinâmico renderizado pelo template
}

/**
 * MainTemplate
 * Componente template principal que estrutura o layout da aplicação
 * Define a estrutura padrão com: Logo no topo, Menu, conteúdo dinâmico e Footer
 * 
 * @param {MainTemplateProps} props - Props do componente
 * @param {React.ReactNode} props.children - Conteúdo dinamicamente inserido entre Menu e Footer
 * @returns {JSX.Element} Estrutura de layout completa da aplicação
 */
export function MainTemplate({ children }: MainTemplateProps) {
    return (
        <>
            {/* Container com Logo - Header da aplicação */}
            <Container>
                <Logo></Logo>
            </Container>

            {/* Container com Menu - Navegação principal */}
            <Container>
                <Menu></Menu>
            </Container>

            {/* Renderiza o conteúdo específico de cada página */}
            {children}

            {/* Container com Footer - Rodapé da aplicação */}
            <Container>
                <Footer />
            </Container>

        </>
    );
}


