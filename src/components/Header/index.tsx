import cesta from '../../assets/cesta.svg'
import { useAppSelector } from '../../hooks'
import { paraReal } from '../Produto'
import * as S from './styles'

const Header = () => {
  const itensNoCarrinho = useAppSelector((state) => state.carrinho.itens)
  const favoritos = useAppSelector((state) => state.carrinho.favoritos)

  const valorTotal = itensNoCarrinho.reduce(
    (acumulador, item) => acumulador + item.preco,
    0
  )

  return (
    <S.Header>
      <h1>EBAC Sports</h1>
      <div>
        <span>{favoritos.length} favoritos</span>
        <img src={cesta} alt="Carrinho" />
        <span>
          {itensNoCarrinho.length} itens, valor total: {paraReal(valorTotal)}
        </span>
      </div>
    </S.Header>
  )
}

export default Header
