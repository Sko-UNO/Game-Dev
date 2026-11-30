class MainGameObjectBody extends GameObject{
	constructor(){
		super("MainBody", ["PlayerDisplay"], "character")
		this.addComponent(new Polygon(), {fillStyle:"Gold", points:[
			new Vector2(0, -20),
			new Vector2(-20, 0),
			new Vector2(0, 20),
			new Vector2(20, 0)
		]})
		this.addComponent(new MainGameObjectAnim())
	}
}