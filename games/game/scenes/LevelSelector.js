class LevelSelector extends Scene{
	constructor(){
		super()
		let levelOneButton = this.instantiate(new LevelButtonGameObject(), new Vector2(20, 20))
		
		levelOneButton.getComponent(LevelButtonController).chosenLevel = Level01
		let levelOneButtonText = this.instantiate(new LevelButtonText(), new Vector2(50, 58))
		levelOneButtonText.getComponent(TextLabel).text = "1"
		levelOneButtonText.transform.setParent(levelOneButton.transform)
		
		let levelTwoButton = this.instantiate(new LevelButtonGameObject(), new Vector2(140, 20))
		
		levelTwoButton.getComponent(LevelButtonController).chosenLevel = Level02
		let levelTwoButtonText = this.instantiate(new LevelButtonText(), new Vector2(50, 58))
		levelTwoButtonText.getComponent(TextLabel).text = "2"
		levelTwoButtonText.transform.setParent(levelTwoButton.transform)
		
		this.instantiate(new LevelControllerGameObject())
	}
}