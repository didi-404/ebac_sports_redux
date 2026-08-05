import Produto from '../components/Produto'
import { useGetProdutosQuery } from '../services/api'
import * as S from './styles'

const Produtos = () => {
  const {
    data: produtos = [],
    isLoading,
    isError,
    refetch
  } = useGetProdutosQuery()

  if (isLoading) {
    return <S.Mensagem>Carregando produtos...</S.Mensagem>
  }

  if (isError) {
    return (
      <S.Mensagem>
        <p>Não foi possível carregar os produtos.</p>
        <button type="button" onClick={refetch}>
          Tentar novamente
        </button>
      </S.Mensagem>
    )
  }

  return (
    <S.Produtos>
      {produtos.map((produto) => (
        <Produto key={produto.id} produto={produto} />
      ))}
    </S.Produtos>
  )
}

export default Produtos
