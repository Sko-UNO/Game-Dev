class EnemyLaserGameObject extends GameObject{
	constructor(){
		super("EnemyLaser", [], "lasers")
		this.addComponent(new EnemyLaserController())
		this.addComponent(new Polygon(), {fillStyle:"red", points:Assets.tower})
		this.transform.scale = new Vector2(.15, .15)
		this.addComponent(new Collider())
	}
}