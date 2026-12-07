class MainGameObjectFrameAnim extends Component{
	fixedUpdate(){
		if(!Input.keysDown.includes("ArrowRight"))
			this.gameObject.getComponent(Polygon).points = [
				new Vector2(0, 40),
				new Vector2(-5, 35),
				new Vector2(-15, 45),
				new Vector2(-30, 100),
				new Vector2(30, 100),
				new Vector2(15, 45),
				new Vector2(5, 35),
				new Vector2(0, 40)
			]
		if(!Input.keysDown.includes("ArrowLeft"))
			this.gameObject.getComponent(Polygon).points = [
				new Vector2(0, 40),
				new Vector2(-5, 35),
				new Vector2(-15, 45),
				new Vector2(-30, 100),
				new Vector2(30, 100),
				new Vector2(15, 45),
				new Vector2(5, 35),
				new Vector2(0, 40)
			]
	}
	update(){
		if(Input.keysDown.includes("ArrowRight"))
			this.gameObject.getComponent(Polygon).points = [
				new Vector2(10, 40),
				new Vector2(5, 35),
				new Vector2(-5, 45),
				new Vector2(-30, 100),
				new Vector2(30, 100),
				new Vector2(25, 45),
				new Vector2(15, 35),
				new Vector2(10, 40)
			]
		if(Input.keysDown.includes("ArrowLeft"))
			this.gameObject.getComponent(Polygon).points = [
				new Vector2(-10, 40),
				new Vector2(-15, 35),
				new Vector2(-25, 45),
				new Vector2(-30, 100),
				new Vector2(30, 100),
				new Vector2(5, 45),
				new Vector2(-5, 35),
				new Vector2(-10, 40)
			]
	}
}