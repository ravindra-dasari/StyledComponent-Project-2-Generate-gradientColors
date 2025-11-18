import {Component} from 'react'
import GradientDirectionItem from '../GradientDirectionItem'
import {
  AppContainer,
  Heading,
  SubHeading,
  DirectionsList,
  ColorsContainer,
  ColorItem,
  ColorValue,
  ColorInput,
  GenerateButton,
  GradientContainer,
} from './styledComponents'

const gradientDirectionsList = [
  {directionId: 'TOP', value: 'top', displayText: 'Top'},
  {directionId: 'BOTTOM', value: 'bottom', displayText: 'Bottom'},
  {directionId: 'RIGHT', value: 'right', displayText: 'Right'},
  {directionId: 'LEFT', value: 'left', displayText: 'Left'},
]

class GradientGenerator extends Component {
  state = {
    activeDirection: gradientDirectionsList[0].value,
    color1: '#8ae323',
    color2: '#014f7b',
    gradientDirection: gradientDirectionsList[0].value,
    gradientColor1: '#8ae323',
    gradientColor2: '#014f7b',
  }

  onClickDirection = value => {
    this.setState({activeDirection: value})
  }

  onChangeColor1 = event => {
    this.setState({color1: event.target.value})
  }

  onChangeColor2 = event => {
    this.setState({color2: event.target.value})
  }

  onGenerate = () => {
    const {activeDirection, color1, color2} = this.state
    this.setState({
      gradientDirection: activeDirection,
      gradientColor1: color1,
      gradientColor2: color2,
    })
  }

  render() {
    const {
      activeDirection,
      color1,
      color2,
      gradientDirection,
      gradientColor1,
      gradientColor2,
    } = this.state

    const gradientValue = `linear-gradient(to ${gradientDirection}, ${gradientColor1}, ${gradientColor2})`

    return (
      <GradientContainer
        data-testid="gradientGenerator"
        gradient={gradientValue}
      >
        <AppContainer>
          <Heading>Generate a CSS Color Gradient</Heading>
          <SubHeading>Choose Direction</SubHeading>

          <DirectionsList>
            {gradientDirectionsList.map(each => (
              <GradientDirectionItem
                key={each.directionId}
                details={each}
                isActive={each.value === activeDirection}
                onClickDirection={this.onClickDirection}
              />
            ))}
          </DirectionsList>

          <SubHeading>Pick the Colors</SubHeading>

          <ColorsContainer>
            <ColorItem>
              <ColorValue>{color1}</ColorValue>
              <ColorInput
                type="color"
                value={color1}
                onChange={this.onChangeColor1}
              />
            </ColorItem>

            <ColorItem>
              <ColorValue>{color2}</ColorValue>
              <ColorInput
                type="color"
                value={color2}
                onChange={this.onChangeColor2}
              />
            </ColorItem>
          </ColorsContainer>

          <GenerateButton type="button" onClick={this.onGenerate}>
            Generate
          </GenerateButton>
        </AppContainer>
      </GradientContainer>
    )
  }
}

export default GradientGenerator
