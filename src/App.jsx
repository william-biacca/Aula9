import './App.module.css'
import TitulosDuplos from './components/titulosDuplos';
import Contador from './components/Contador';
import ListaInvisivel from './components/ListaInvisivel';
import PainelAlunos from './components/PainelAlunos';
import ListagemAntiga from './components/ListagemAntiga';
import Usuarios from './components/Usuario';
import AlertaPerigoso from './components/AlertaPerigoso';
import BuscaSegura from './components/BuscaSegura';
import Mural from './components/Mural';
import PuxadorInfinito from './components/PuxadorInfinito';
import CaixaVermelha from './components/CaixaVermelha';
import AtualizaOcupacao from './components/AtualizaOcupacao';
import Catalogo from './components/Catalogo';
import PainelVip from './components/PainelVip';
import DepositoDuplo from './components/DepositoDuplo';
function App() {

  return (
    <>
      <TitulosDuplos />
      <Contador />
      <ListaInvisivel />
      <PainelAlunos />
      <ListagemAntiga />
      <Usuarios nomePerfil={"Gabriela"} idade={17}/>
      <AlertaPerigoso />
      <BuscaSegura />
      <Mural />
      <PuxadorInfinito />
      <CaixaVermelha />
      <AtualizaOcupacao />
      <Catalogo produtos={[{id: 1, nome: "Camiseta"}, {id: 2, nome: "Calça"}]} />
      <PainelVip isVip={true} />
      <DepositoDuplo />
    </>
  )
}

export default App