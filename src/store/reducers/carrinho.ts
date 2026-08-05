import { createSlice, PayloadAction } from '@reduxjs/toolkit'

import { Produto } from '../../types/Produto'

type CarrinhoState = {
  itens: Produto[]
  favoritos: Produto[]
}

const initialState: CarrinhoState = {
  itens: [],
  favoritos: []
}

const carrinhoSlice = createSlice({
  name: 'carrinho',
  initialState,
  reducers: {
    adicionar: (state, action: PayloadAction<Produto>) => {
      const produtoJaExiste = state.itens.some(
        (produto) => produto.id === action.payload.id
      )

      if (!produtoJaExiste) {
        state.itens.push(action.payload)
      }
    },
    remover: (state, action: PayloadAction<number>) => {
      state.itens = state.itens.filter(
        (produto) => produto.id !== action.payload
      )
    },
    favoritar: (state, action: PayloadAction<Produto>) => {
      const produtoEstaFavoritado = state.favoritos.some(
        (produto) => produto.id === action.payload.id
      )

      if (produtoEstaFavoritado) {
        state.favoritos = state.favoritos.filter(
          (produto) => produto.id !== action.payload.id
        )
      } else {
        state.favoritos.push(action.payload)
      }
    }
  }
})

export const { adicionar, remover, favoritar } = carrinhoSlice.actions

export default carrinhoSlice.reducer
