import styled from 'styled-components'

export const GradientContainer = styled.div`
  background-image: ${props => props.gradient};
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const AppContainer = styled.div`
  padding: 30px;
  border-radius: 12px;
  text-align: center;
  font-family: 'Roboto';
`

export const Heading = styled.h1`
  color: #1e293b;
`

export const SubHeading = styled.p`
  color: #334155;
  font-size: 18px;
  margin-top: 20px;
`

export const DirectionsList = styled.ul`
  display: flex;
  justify-content: center;
  padding-left: 0;
  margin-top: 20px;
`

export const ColorsContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 20px;
`

export const ColorItem = styled.div`
  margin: 0 10px;
  text-align: center;
`

export const ColorLabel = styled.p`
  color: #334155;
  font-size: 14px;
`

export const ColorValue = styled.p`
  color: #1e293b;
  font-size: 16px;
`

export const ColorInput = styled.input`
  width: 60px;
  height: 35px;
  border: none;
  margin-top: 5px;
`

export const GenerateButton = styled.button`
  margin-top: 30px;
  background-color: #00c9b7;
  color: white;
  border: none;
  padding: 10px 25px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
`
