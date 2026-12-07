class MainGameObjectFrame extends GameObject{
	constructor(){
		super("MainFrame", ["PlayerDisplay"], "character")
		this.addComponent(new Polygon(), {fillStyle:"gold", points:[
			new Vector2(0, 40),
			new Vector2(-5, 35),
			new Vector2(-15, 45),
			new Vector2(-30, 100),
			new Vector2(30, 100),
			new Vector2(15, 45),
			new Vector2(5, 35),
			new Vector2(0, 40)
		]})
		this.addComponent(new MainGameObjectFrameAnim())
	}
}