import styled from 'styled-components'

export const DirectionListItem = styled.li`
  list-style-type: none;
  margin-right: 10px;
`

export const DirectionButton = styled.button`
  background-color: #ffffff79;
  color: #1e293b;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  opacity: ${props => (props.isActive ? 1 : 0.5)};
`
