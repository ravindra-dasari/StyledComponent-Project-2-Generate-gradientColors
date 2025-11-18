import {DirectionButton, DirectionListItem} from './styledComponents'

const GradientDirectionItem = props => {
  const {details, isActive, onClickDirection} = props
  const {value, displayText} = details

  const onClickButton = () => {
    onClickDirection(value)
  }

  return (
    <DirectionListItem>
      <DirectionButton
        type="button"
        isActive={isActive}
        onClick={onClickButton}
      >
        {displayText}
      </DirectionButton>
    </DirectionListItem>
  )
}

export default GradientDirectionItem
