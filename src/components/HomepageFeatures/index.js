import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Acolhimento e prontuário',
    img: '/img/acolhidos/prontuario.png',
    alt: 'Prontuário de um acolhido com as abas Visão geral, Permanência e histórico, Atendimentos e formulários e Saídas recorrentes',
    to: '/docs/category/acolhidos-e-acolhimentos',
    description:
      'Registre a entrada de uma pessoa, reaproveite o cadastro de quem já passou pela casa, consulte o prontuário, libere o pernoite e encerre o acolhimento.',
  },
  {
    title: 'Rotina diária e frequência',
    img: '/img/rotina-diaria/frequencia.png',
    alt: 'Tela de Frequência com os acolhidos ativos, a situação de cada um e os botões Saída, Retorno e Prontuário',
    to: '/docs/category/rotina-diaria',
    description:
      'Acompanhe o dia no Painel e no Fluxo de acolhimento, registre saídas e retornos, configure saídas recorrentes e entenda a ausência crítica.',
  },
  {
    title: 'Atendimentos e formulários',
    img: '/img/atendimentos/preencher-formulario.png',
    alt: 'Página de um atendimento com o formulário em preenchimento e os botões Salvar rascunho e Finalizar formulário',
    to: '/docs/category/atendimentos-e-formularios',
    description:
      'Registre atendimentos, preencha e finalize formulários, proteja informações sensíveis e monte os formulários da sua instituição.',
  },
];

function Feature({img, alt, title, description, to}) {
  return (
    <div className={clsx('col col--4', styles.feature)}>
      <Link to={to} className={styles.featureLink}>
        <img className={styles.featureImg} src={useBaseUrl(img)} alt={alt} loading="lazy" />
        <Heading as="h3">{title}</Heading>
      </Link>
      <p>{description}</p>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props) => (
            <Feature key={props.title} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
