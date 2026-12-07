class LevelButtonText extends GameObject{
	constructor(){
		super("LevelLabel", [], "UI")
		this.addComponent(new TextLabel(), {fillStyle: "black", font:"30px Times", text:"0", textAlign:"center"})
	}
}