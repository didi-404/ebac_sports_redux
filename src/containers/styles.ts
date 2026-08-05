import styled from 'styled-components'

import { cores } from '../styles'

export const Produtos = styled.ul`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

export const Mensagem = styled.div`
  padding: 32px;
  text-align: center;
  border-radius: 6px;
  background-color: #fff;
  color: ${cores.corPrincipal};

  p {
    margin-bottom: 16px;
  }

  button {
    background-color: ${cores.corPrincipal};
    color: #fff;
    border: 0;
    border-radius: 4px;
    padding: 10px 16px;
    cursor: pointer;
  }
`
